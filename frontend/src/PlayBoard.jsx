import { useEffect, useState } from 'react';
import { checkAnswer, getProblemsByLevel, saveScore } from './api';

export default function PlayBoard({ level, studentName, onBack, onGoRanking }) {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState([]); // contoh: [3, 0, 2]
  const [feedback, setFeedback] = useState(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [checkedCorrect, setCheckedCorrect] = useState(false);
  const [hasWrongAttempt, setHasWrongAttempt] = useState(false);
  const [checking, setChecking] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [savingScore, setSavingScore] = useState(false);

  // Ambil soal dari backend saat level dipilih
  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      setCurrentIndex(0);
      setSelected([]);
      setFeedback(null);
      setHasChecked(false);
      setCheckedCorrect(false);
      setHasWrongAttempt(false);
      setCorrectCount(0);
      setFinished(false);
      try {
        const data = await getProblemsByLevel(level.id);
        setProblems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [level.id]);

  if (loading) return <div className="card-box">Memuat soal...</div>;
  if (error && problems.length === 0) {
    return (
      <div className="card-box">
        <div className="alert alert-error">{error}</div>
        <button className="btn" onClick={onBack}>
          Kembali ke Menu
        </button>
      </div>
    );
  }
  if (problems.length === 0) {
    return (
      <div className="card-box">
        <p>Belum ada soal untuk {level.name}.</p>
        <button className="btn" onClick={onBack}>
          Kembali ke Menu
        </button>
      </div>
    );
  }

  // Tampilan hasil akhir setelah semua soal selesai
  if (finished) {
    return (
      <div className="card-box">
        <h2>Selesai! — {level.name}</h2>
        <p>Nama Siswa: <strong>{studentName}</strong></p>
        <p>Benar pada percobaan pertama: <strong>{correctCount} / {problems.length}</strong></p>
        <p style={{ fontSize: '24px', margin: '12px 0' }}>
          Skor Akhir: <strong>{finalScore}</strong>
        </p>
        <p className="muted">Skor sudah disimpan ke tabel Ranking (Supabase).</p>
        <div className="row-actions">
          <button className="btn btn-primary" onClick={() => onGoRanking(level.id)}>
            Lihat Ranking
          </button>
          <button className="btn" onClick={onBack}>
            Kembali ke Menu
          </button>
        </div>
      </div>
    );
  }

  const current = problems[currentIndex];
  const isLast = currentIndex === problems.length - 1;

  function handlePickCard(cardIdx) {
    if (checkedCorrect || selected.length >= 3 || selected.includes(cardIdx)) return;
    setSelected([...selected, cardIdx]);
    setFeedback(null);
  }

  function handleRemoveSlot(slotPos) {
    if (checkedCorrect) return;
    setSelected(selected.filter((_, i) => i !== slotPos));
    setFeedback(null);
  }

  async function handleCheck() {
    if (selected.length !== 3 || checking || checkedCorrect) return;
    setChecking(true);
    setError('');
    try {
      const res = await checkAnswer(current.id, selected);
      setFeedback(res);
      setHasChecked(true);
      if (res.correct) {
        setCheckedCorrect(true);
        if (!hasWrongAttempt) {
          setCorrectCount((prev) => prev + 1);
        }
      } else {
        setHasWrongAttempt(true);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setChecking(false);
    }
  }

  async function handleNext() {
    if (isLast) {
      const computedScore = Math.round((correctCount / problems.length) * 100);
      setSavingScore(true);
      setError('');
      try {
        await saveScore(studentName, level.id, computedScore);
        setFinalScore(computedScore);
        setFinished(true);
      } catch (err) {
        setError('Gagal menyimpan skor: ' + err.message);
      } finally {
        setSavingScore(false);
      }
      return;
    }

    // Reset state untuk soal berikutnya
    setCurrentIndex((prev) => prev + 1);
    setSelected([]);
    setFeedback(null);
    setHasChecked(false);
    setCheckedCorrect(false);
    setHasWrongAttempt(false);
    setError('');
  }

  return (
    <div className="card-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <strong>{level.name} — Pemain: {studentName}</strong>
        <span>Soal {currentIndex + 1} / {problems.length} | Benar: {correctCount}</span>
      </div>

      <h3 style={{ marginTop: '14px' }}>{current.story}</h3>

      <p className="muted">Klik kartu di bawah untuk mengisi 3 kotak urutan. Klik kotak untuk melepas kartu.</p>

      {/* 3 Slot Jawaban */}
      <div className="slot-list">
        {[0, 1, 2].map((slotPos) => {
          const cardIdx = selected[slotPos];
          const filled = cardIdx !== undefined;
          return (
            <div
              key={slotPos}
              className={`slot-item ${filled ? 'filled' : ''}`}
              onClick={() => filled && handleRemoveSlot(slotPos)}
              title={filled ? 'Klik untuk melepas kartu' : ''}
            >
              <strong>{slotPos + 1}.</strong>
              <span>{filled ? current.cards[cardIdx] : '(Kosong — pilih kartu di bawah)'}</span>
            </div>
          );
        })}
      </div>

      {/* Bank 5 Kartu */}
      <p><strong>Pilihan Kartu:</strong></p>
      <div className="bank-list">
        {current.cards.map((text, idx) => {
          const isPicked = selected.includes(idx);
          return (
            <button
              key={idx}
              className="sentence-card"
              onClick={() => handlePickCard(idx)}
              disabled={isPicked || selected.length >= 3 || checkedCorrect}
            >
              {text}
            </button>
          );
        })}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {feedback && (
        <div className={`alert ${feedback.correct ? 'alert-success' : 'alert-error'}`}>
          {feedback.message}
        </div>
      )}

      <div className="row-actions">
        <button
          className="btn btn-primary"
          onClick={handleCheck}
          disabled={selected.length !== 3 || checking || checkedCorrect}
        >
          {checking ? 'Memeriksa...' : 'Cek Jawaban'}
        </button>

        <button
          className="btn"
          onClick={() => { setSelected([]); setFeedback(null); }}
          disabled={selected.length === 0 || checkedCorrect}
        >
          Reset Pilihan
        </button>

        {hasChecked && (
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={savingScore}
          >
            {savingScore
              ? 'Menyimpan...'
              : isLast
              ? 'Selesai & Simpan Skor'
              : 'Soal Berikutnya'}
          </button>
        )}

        <button className="btn" onClick={onBack} style={{ marginLeft: 'auto' }}>
          Keluar ke Menu
        </button>
      </div>
    </div>
  );
}
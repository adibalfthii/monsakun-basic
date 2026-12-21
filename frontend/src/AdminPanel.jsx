import { useEffect, useState } from 'react';
import {
  createProblem,
  deleteProblem,
  getAdminProblems,
  updateProblem,
} from './api';

const EMPTY_CARDS = ['', '', '', '', ''];

// Ubah array [[0,3,2],[3,0,2]] menjadi teks "0,3,2; 3,0,2"
function formatValidAnswers(arr) {
  if (!Array.isArray(arr)) return '';
  return arr.map((seq) => seq.join(',')).join('; ');
}

// Ubah teks "0,3,2; 3,0,2" kembali ke array [[0,3,2],[3,0,2]] + validasi
function parseValidAnswers(text) {
  const groups = text
    .split(';')
    .map((g) => g.trim())
    .filter(Boolean);

  if (groups.length === 0) return null;

  const result = [];
  for (const group of groups) {
    const nums = group.split(',').map((n) => Number(n.trim()));
    if (
      nums.length !== 3 ||
      nums.some((n) => !Number.isInteger(n) || n < 0 || n > 4) ||
      new Set(nums).size !== 3
    ) {
      return null;
    }
    result.push(nums);
  }
  return result;
}

export default function AdminPanel({ levels }) {
  const [filterLevel, setFilterLevel] = useState('');
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // State form
  const [editingId, setEditingId] = useState(null);
  const [levelId, setLevelId] = useState(1);
  const [story, setStory] = useState('');
  const [cards, setCards] = useState(EMPTY_CARDS);
  const [validAnswersText, setValidAnswersText] = useState('');
  const [saving, setSaving] = useState(false);

  async function loadProblems(lvl) {
    setLoading(true);
    setError('');
    try {
      const data = await getAdminProblems(lvl);
      setProblems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProblems(filterLevel);
  }, [filterLevel]);

  function resetForm() {
    setEditingId(null);
    setLevelId(1);
    setStory('');
    setCards(EMPTY_CARDS);
    setValidAnswersText('');
  }

  function handleCardChange(idx, value) {
    const updated = [...cards];
    updated[idx] = value;
    setCards(updated);
  }

  function handleEdit(problem) {
    setEditingId(problem.id);
    setLevelId(problem.level_id);
    setStory(problem.story);
    setCards(problem.cards);
    setValidAnswersText(formatValidAnswers(problem.valid_answers));
    setNotice('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id) {
    if (!window.confirm('Yakin ingin menghapus soal ini?')) return;
    setError('');
    setNotice('');
    try {
      await deleteProblem(id);
      if (editingId === id) resetForm();
      setNotice('Soal berhasil dihapus.');
      loadProblems(filterLevel);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setNotice('');

    const trimmedCards = cards.map((c) => c.trim());
    if (!story.trim() || trimmedCards.some((c) => !c)) {
      setError('Instruksi soal dan kelima kartu wajib diisi.');
      return;
    }

    const parsedAnswers = parseValidAnswers(validAnswersText);
    if (!parsedAnswers) {
      setError(
        'Format kunci jawaban salah. Contoh benar: 0,3,2; 3,0,2 (3 angka berbeda dari 0 sampai 4, pisah koma; variasi dipisah titik koma).'
      );
      return;
    }

    const payload = {
      level_id: Number(levelId),
      story: story.trim(),
      cards: trimmedCards,
      valid_answers: parsedAnswers,
    };

    setSaving(true);
    try {
      if (editingId) {
        await updateProblem(editingId, payload);
        setNotice('Soal berhasil diperbarui.');
      } else {
        await createProblem(payload);
        setNotice('Soal baru berhasil ditambahkan.');
      }
      resetForm();
      loadProblems(filterLevel);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      {/* Form Tambah / Edit */}
      <div className="card-box">
        <h2>{editingId ? `Edit Soal #${editingId}` : 'Admin Guru — Tambah Soal Baru'}</h2>

        {error && <div className="alert alert-error">{error}</div>}
        {notice && <div className="alert alert-success">{notice}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-level">Level (Kelas SD)</label>
            <select
              id="admin-level"
              className="select"
              value={levelId}
              onChange={(e) => setLevelId(Number(e.target.value))}
            >
              {levels.map((lvl) => (
                <option key={lvl.id} value={lvl.id}>
                  {lvl.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="admin-story">Instruksi Soal</label>
            <input
              id="admin-story"
              className="input"
              type="text"
              placeholder="Contoh: Susun 3 kartu untuk membuat soal cerita: 10 + 5 = ?"
              value={story}
              onChange={(e) => setStory(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Daftar 5 Kartu Kalimat (indeks 0 sampai 4)</label>
            {cards.map((val, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                <strong style={{ width: '32px' }}>[{idx}]</strong>
                <input
                  className="input"
                  type="text"
                  placeholder={`Teks kartu indeks ${idx}`}
                  value={val}
                  onChange={(e) => handleCardChange(idx, e.target.value)}
                />
              </div>
            ))}
          </div>

          <div className="form-group">
            <label htmlFor="admin-answers">
              Kunci Urutan Benar (multi-jawaban dipisah tanda <code>;</code>)
            </label>
            <input
              id="admin-answers"
              className="input"
              type="text"
              placeholder="Contoh: 0,3,2; 3,0,2"
              value={validAnswersText}
              onChange={(e) => setValidAnswersText(e.target.value)}
            />
            <span className="muted">
              Pakai 3 angka indeks kartu (0–4) yang benar. Jika ada 2 urutan benar, pisahkan dengan tanda titik koma (;).
            </span>
          </div>

          <div className="row-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambah Soal'}
            </button>
            {editingId && (
              <button type="button" className="btn" onClick={resetForm}>
                Batal Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Daftar Soal */}
      <div className="card-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>Daftar Soal ({problems.length})</h3>
          <select
            className="select"
            style={{ width: 'auto' }}
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
          >
            <option value="">Semua Level</option>
            {levels.map((lvl) => (
              <option key={lvl.id} value={lvl.id}>
                {lvl.name}
              </option>
            ))}
          </select>
        </div>

        {loading && <p>Memuat daftar soal...</p>}

        {!loading && problems.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Level</th>
                <th>Soal & Kartu</th>
                <th>Kunci</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {problems.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>Level {p.level_id}</td>
                  <td>
                    <strong>{p.story}</strong>
                    <ol start="0" style={{ margin: '6px 0 0 18px', padding: 0 }}>
                      {p.cards.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ol>
                  </td>
                  <td>{formatValidAnswers(p.valid_answers)}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <button className="btn" onClick={() => handleEdit(p)}>
                        Edit
                      </button>
                      <button className="btn btn-danger" onClick={() => handleDelete(p.id)}>
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
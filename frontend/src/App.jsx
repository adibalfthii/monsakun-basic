import { useEffect, useState } from 'react';
import { getLevels, getScores } from './api';
import PlayBoard from './PlayBoard';
import Ranking from './Ranking';
import AdminPanel from './AdminPanel';

const LEVEL_ICONS = {
  1: '🌱',
  2: '📘',
  3: '🚀',
};

const ABACUS_ROWS = [
  { y: 24, color: '#ef4444' },
  { y: 40, color: '#3b82f6' },
  { y: 56, color: '#f59e0b' },
  { y: 72, color: '#10b981' },
];

export default function App() {
  const [page, setPage] = useState('dashboard'); // 'dashboard' | 'levels' | 'play' | 'ranking' | 'admin'
  const [levels, setLevels] = useState([]);
  const [scores, setScores] = useState([]);
  const [loadingLevels, setLoadingLevels] = useState(true);
  const [error, setError] = useState('');

  const [studentName, setStudentName] = useState('');
  const [editingName, setEditingName] = useState(true);
  const [nameError, setNameError] = useState('');
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [rankingLevel, setRankingLevel] = useState('');

  // Ambil daftar level saat aplikasi pertama dibuka
  useEffect(() => {
    async function loadLevels() {
      setLoadingLevels(true);
      setError('');
      try {
        const data = await getLevels();
        setLevels(data);
      } catch (err) {
        setError('Gagal mengambil data level dari backend: ' + err.message);
      } finally {
        setLoadingLevels(false);
      }
    }
    loadLevels();
  }, []);

  // Ambil skor terbaru tiap kembali ke Dashboard untuk kartu statistik
  useEffect(() => {
    if (page !== 'dashboard') return;
    async function loadScores() {
      try {
        const data = await getScores('');
        setScores(data);
      } catch {
        setScores([]);
      }
    }
    loadScores();
  }, [page]);

  const cleanName = studentName.trim();
  const initial = cleanName ? cleanName[0].toUpperCase() : '?';

  // Hitung statistik nyata milik siswa dari tabel student_scores
  const myScores = cleanName
    ? scores.filter(
        (s) => s.student_name.toLowerCase() === cleanName.toLowerCase()
      )
    : [];
  const totalPoints = myScores.reduce((sum, s) => sum + s.score, 0);
  const sessionsDone = myScores.length;
  const avgScore =
    sessionsDone > 0 ? Math.round(totalPoints / sessionsDone) : 0;
  const levelsTried = new Set(myScores.map((s) => s.level_id)).size;
  const totalLevels = levels.length || 3;
  const progressPercent = Math.round((levelsTried / totalLevels) * 100);

  function handleSaveName(e) {
    e.preventDefault();
    if (!studentName.trim()) {
      setNameError('Masukkan nama kamu dulu sebelum bermain.');
      return;
    }
    setNameError('');
    setEditingName(false);
  }

  function handleSwitchStudent() {
    setEditingName(true);
    setNameError('');
    setPage('dashboard');
  }

  function handleStart(level) {
    if (!studentName.trim()) {
      setNameError('Masukkan nama kamu terlebih dahulu sebelum memilih level.');
      setEditingName(true);
      setPage('dashboard');
      return;
    }
    setNameError('');
    setSelectedLevel(level);
    setPage('play');
  }

  function handleGoRanking(levelId = '') {
    setRankingLevel(levelId);
    setPage('ranking');
  }

  const pageLabels = {
    dashboard: 'Dashboard',
    levels: 'Permainan',
    play: selectedLevel ? selectedLevel.name : 'Permainan',
    ranking: 'Ranking',
    admin: 'Admin Guru',
  };

  return (
    <div className="app-layout">
      {/* ---------- Sidebar Kiri ---------- */}
      <aside className="sidebar">
        <div className="brand" onClick={() => setPage('dashboard')}>
          <div className="brand-icon-box">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <rect
                x="4"
                y="2"
                width="16"
                height="20"
                rx="3"
                fill="none"
                stroke="#d97706"
                strokeWidth="2"
              />
              <rect x="7.5" y="5.5" width="9" height="4" rx="1" fill="#d97706" />
              <circle cx="8.5" cy="13" r="1.2" fill="#d97706" />
              <circle cx="12" cy="13" r="1.2" fill="#d97706" />
              <circle cx="15.5" cy="13" r="1.2" fill="#d97706" />
              <circle cx="8.5" cy="17" r="1.2" fill="#d97706" />
              <circle cx="12" cy="17" r="1.2" fill="#d97706" />
              <circle cx="15.5" cy="17" r="1.2" fill="#d97706" />
            </svg>
          </div>
          <div>
            <div className="brand-title">monsakun</div>
            <div className="brand-sub">Math Adventure</div>
          </div>
        </div>

        <div className="sidebar-label">MENU UTAMA</div>
        <nav className="sidebar-menu">
          <button
            className={`menu-item ${page === 'dashboard' ? 'active' : ''}`}
            onClick={() => setPage('dashboard')}
          >
            <span>🏠 Dashboard</span>
            {page === 'dashboard' && <span className="active-dot" />}
          </button>

          <button
            className={`menu-item ${
              page === 'levels' || page === 'play' ? 'active' : ''
            }`}
            onClick={() => setPage('levels')}
          >
            <span>🔢 Permainan</span>
            {(page === 'levels' || page === 'play') && (
              <span className="active-dot" />
            )}
          </button>

          <button
            className={`menu-item ${page === 'ranking' ? 'active' : ''}`}
            onClick={() => handleGoRanking('')}
          >
            <span>🏆 Ranking</span>
            {page === 'ranking' && <span className="active-dot" />}
          </button>

          <button
            className={`menu-item ${page === 'admin' ? 'active' : ''}`}
            onClick={() => setPage('admin')}
          >
            <span>⚙️ Admin Guru</span>
            {page === 'admin' && <span className="active-dot" />}
          </button>
        </nav>

        <div className="help-box">
          <div className="help-icon">?</div>
          <strong>Butuh bantuan?</strong>
          <p>Tanyakan kepada guru jika kamu mengalami kesulitan.</p>
        </div>
      </aside>

      {/* ---------- Area Kanan (Topbar + Konten) ---------- */}
      <div className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span className="muted">Monsakun</span>
            <span className="muted">/</span>
            <strong>{pageLabels[page]}</strong>
          </div>

          <div className="topbar-right">
            <button className="btn-outline" onClick={handleSwitchStudent}>
              Ganti Siswa
            </button>
            <div className="profile-chip">
              <div className="avatar">{initial}</div>
              <div>
                <div className="profile-name">{cleanName || 'Tamu'}</div>
                <div className="profile-sub">Siswa SD</div>
              </div>
            </div>
          </div>
        </header>

        <main className="content">
          {error && <div className="alert alert-error">{error}</div>}

          {/* ===== HALAMAN DASHBOARD ===== */}
          {page === 'dashboard' && (
            <div>
              {/* Hero Banner */}
              <section className="hero-banner">
                <div className="hero-text">
                  <span className="hero-badge">✨ Waktunya belajar!</span>
                  <h2>Halo, {cleanName || 'Teman'}! 👋</h2>
                  <p>Siap mengasah kemampuan matematikamu hari ini?</p>

                  {editingName || !cleanName ? (
                    <form className="name-form" onSubmit={handleSaveName}>
                      <input
                        className="input"
                        type="text"
                        placeholder="Ketik namamu (contoh: Budi)"
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          setNameError('');
                        }}
                      />
                      <button type="submit" className="btn btn-primary">
                        Simpan
                      </button>
                    </form>
                  ) : (
                    <button
                      className="btn btn-primary btn-hero"
                      onClick={() => setPage('levels')}
                    >
                      Mulai Bermain &rsaquo;
                    </button>
                  )}

                  {nameError && (
                    <div className="alert alert-error" style={{ maxWidth: '380px' }}>
                      {nameError}
                    </div>
                  )}
                </div>

                {/* Ilustrasi Sederhana (Sempoa SVG + Kartu 7+3 + Bintang) */}
                <div className="hero-art" aria-hidden="true">
                  <div className="float-card float-math">7 + 3</div>
                  <div className="float-card float-star">⭐</div>
                  <div className="abacus-card">
                    <svg viewBox="0 0 120 96" width="120" height="96">
                      <rect
                        x="8"
                        y="8"
                        width="104"
                        height="80"
                        rx="10"
                        fill="#fef3c7"
                        stroke="#b45309"
                        strokeWidth="5"
                      />
                      {ABACUS_ROWS.map((row) => (
                        <g key={row.y}>
                          <line
                            x1="11"
                            y1={row.y}
                            x2="109"
                            y2={row.y}
                            stroke="#b45309"
                            strokeWidth="2.5"
                          />
                          {[24, 37, 50, 63, 96].map((cx) => (
                            <ellipse
                              key={cx}
                              cx={cx}
                              cy={row.y}
                              rx="5.5"
                              ry="6"
                              fill={row.color}
                              stroke="#ffffff"
                              strokeWidth="1"
                            />
                          ))}
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </section>

              {/* Ringkasan Belajar */}
              <div className="section-head">
                <h3>Ringkasan Belajarmu</h3>
                <p className="muted">Terus semangat, kamu pasti bisa!</p>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon icon-yellow">⭐</div>
                  <div>
                    <div className="stat-value">{totalPoints}</div>
                    <div className="stat-title">Total Poin</div>
                    <div className="stat-sub">Dari semua sesi</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon icon-blue">📘</div>
                  <div>
                    <div className="stat-value">{sessionsDone}</div>
                    <div className="stat-title">Sesi Selesai</div>
                    <div className="stat-sub">Total 30 soal tersedia</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon icon-green">🏆</div>
                  <div>
                    <div className="stat-value">{avgScore}%</div>
                    <div className="stat-title">Rata-rata Skor</div>
                    <div className="stat-sub">
                      {sessionsDone > 0 ? 'Pertahankan!' : 'Ayo mulai main!'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bagian Bawah: Level + Progres */}
              <div className="bottom-grid">
                <div className="card-box" style={{ marginBottom: 0 }}>
                  <div className="card-header-row">
                    <div>
                      <h3 style={{ margin: 0 }}>Level Permainan</h3>
                      <p className="muted" style={{ margin: '2px 0 0' }}>
                        Pilih level sesuai kelasmu dan mulai tantangan.
                      </p>
                    </div>
                    <button
                      className="link-btn"
                      onClick={() => setPage('levels')}
                    >
                      Lihat semua &rsaquo;
                    </button>
                  </div>

                  {loadingLevels ? (
                    <p className="muted">Memuat daftar level...</p>
                  ) : (
                    <div className="level-list">
                      {levels.map((lvl) => (
                        <div key={lvl.id} className="level-row">
                          <div className="level-row-left">
                            <div className={`level-badge badge-${lvl.id}`}>
                              {LEVEL_ICONS[lvl.id] || '🎯'}
                            </div>
                            <div>
                              <strong>{lvl.name}</strong>
                              <div className="muted">{lvl.description}</div>
                            </div>
                          </div>
                          <button
                            className={`link-start start-${lvl.id}`}
                            onClick={() => handleStart(lvl)}
                          >
                            Mulai
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="card-box" style={{ marginBottom: 0 }}>
                  <h3 style={{ margin: 0 }}>Progres Belajar</h3>
                  <p className="muted" style={{ margin: '2px 0 16px' }}>
                    Level yang sudah dicoba
                  </p>
                  <div className="progress-number">
                    <strong>{levelsTried}</strong>
                    <span className="muted"> / {totalLevels} level</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <p className="muted" style={{ marginTop: '10px' }}>
                    {progressPercent}% level telah diselesaikan.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ===== HALAMAN PILIH LEVEL (PERMAINAN) ===== */}
          {page === 'levels' && (
            <div>
              <div className="card-box">
                <h2 style={{ marginTop: 0 }}>Pilih Level Permainan</h2>
                <p className="muted" style={{ marginBottom: 0 }}>
                  Setiap level berisi 10 soal cerita matematika. Pilih dan susun{' '}
                  <strong>3 kartu kalimat</strong> sesuai operasi hitung yang diminta.
                </p>
              </div>

              {loadingLevels ? (
                <div className="card-box">Memuat daftar level...</div>
              ) : (
                <div className="level-grid">
                  {levels.map((lvl) => (
                    <div
                      key={lvl.id}
                      className={`card-box level-card level-${lvl.id}`}
                    >
                      <div className={`level-badge badge-${lvl.id}`}>
                        {LEVEL_ICONS[lvl.id] || '🎯'}
                      </div>
                      <h3>{lvl.name}</h3>
                      <p className="muted">{lvl.description}</p>
                      <button
                        className="btn btn-primary"
                        onClick={() => handleStart(lvl)}
                      >
                        Mulai Main
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ===== HALAMAN MAIN ===== */}
          {page === 'play' && selectedLevel && (
            <PlayBoard
              level={selectedLevel}
              studentName={cleanName}
              onBack={() => setPage('dashboard')}
              onGoRanking={handleGoRanking}
            />
          )}

          {/* ===== HALAMAN RANKING ===== */}
          {page === 'ranking' && (
            <Ranking levels={levels} initialLevelFilter={rankingLevel} />
          )}

          {/* ===== HALAMAN ADMIN GURU ===== */}
          {page === 'admin' && <AdminPanel levels={levels} />}
        </main>
      </div>
    </div>
  );
}
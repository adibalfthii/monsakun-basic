import { useEffect, useState } from 'react';
import { getScores } from './api';

export default function Ranking({ levels, initialLevelFilter }) {
  const [filterLevel, setFilterLevel] = useState(
    initialLevelFilter ? String(initialLevelFilter) : ''
  );
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await getScores(filterLevel);
        setScores(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [filterLevel]);

  function getLevelName(levelId) {
    const found = levels.find((l) => l.id === levelId);
    return found ? found.name : `Level ${levelId}`;
  }

  return (
    <div className="card-box">
      <h2>Ranking / Papan Peringkat</h2>

      <div className="form-group" style={{ maxWidth: '260px' }}>
        <label htmlFor="filter-ranking">Filter Level</label>
        <select
          id="filter-ranking"
          className="select"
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

      {loading && <p>Memuat ranking...</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && scores.length === 0 && (
        <p className="muted">Belum ada skor yang tersimpan.</p>
      )}

      {!loading && !error && scores.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Nama Siswa</th>
              <th>Level</th>
              <th>Skor</th>
              <th>Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((row, idx) => (
              <tr key={row.id}>
                <td>{idx + 1}</td>
                <td>{row.student_name}</td>
                <td>{getLevelName(row.level_id)}</td>
                <td><strong>{row.score}</strong></td>
                <td>{new Date(row.created_at).toLocaleDateString('id-ID')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
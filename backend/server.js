const express = require('express');
const cors = require('cors');
const supabase = require('./supabase');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware dasar
app.use(cors());          // Izinkan request dari frontend React
app.use(express.json());  // Baca data JSON dari body request

// ------------------------------------------------------------
// 1. Cek server hidup
// ------------------------------------------------------------
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Backend Monsakun berjalan!' });
});

// ------------------------------------------------------------
// 2. Ambil daftar 3 level (Kelas 4, 5, 6 SD)
// ------------------------------------------------------------
app.get('/api/levels', async (req, res) => {
  const { data, error } = await supabase
    .from('levels')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// ------------------------------------------------------------
// 3. Ambil soal untuk siswa berdasarkan level (tanpa kunci jawaban!)
// ------------------------------------------------------------
app.get('/api/levels/:levelId/problems', async (req, res) => {
  const levelId = Number(req.params.levelId);

  const { data, error } = await supabase
    .from('problems')
    .select('id, level_id, story, cards')
    .eq('level_id', levelId)
    .order('id', { ascending: true });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// ------------------------------------------------------------
// 4. Cek jawaban siswa (mendukung multi-jawaban)
// Body: { problem_id: 1, selected_indices: [0, 2, 1] }
// ------------------------------------------------------------
app.post('/api/problems/check', async (req, res) => {
  const { problem_id, selected_indices } = req.body;

  if (!problem_id || !Array.isArray(selected_indices)) {
    return res.status(400).json({ error: 'Data jawaban tidak lengkap.' });
  }

  const { data, error } = await supabase
    .from('problems')
    .select('valid_answers')
    .eq('id', problem_id)
    .single();

  if (error || !data) {
    return res.status(404).json({ error: 'Soal tidak ditemukan.' });
  }

  // Pastikan semua pilihan berupa angka
  const jawabanSiswa = selected_indices.map(Number);

  // Cocokkan urutan kartu siswa dengan setiap variasi kunci di valid_answers
  const isCorrect = data.valid_answers.some((kunci) => {
    return (
      Array.isArray(kunci) &&
      kunci.length === jawabanSiswa.length &&
      kunci.every((angka, i) => Number(angka) === jawabanSiswa[i])
    );
  });

  res.json({
    correct: isCorrect,
    message: isCorrect
      ? 'Benar! Susunan kartu kamu tepat.'
      : 'Belum tepat, coba periksa lagi urutan kartunya.',
  });
});

// ------------------------------------------------------------
// 5. Simpan skor siswa ke database
// Body: { student_name: "Budi", level_id: 1, score: 80 }
// ------------------------------------------------------------
app.post('/api/scores', async (req, res) => {
  const { student_name, level_id, score } = req.body;

  if (
    !student_name ||
    !student_name.trim() ||
    !level_id ||
    score === undefined ||
    score === null ||
    Number.isNaN(Number(score))
  ) {
    return res.status(400).json({ error: 'Nama, level, dan skor wajib diisi.' });
  }

  const { data, error } = await supabase
    .from('student_scores')
    .insert({
      student_name: student_name.trim(),
      level_id: Number(level_id),
      score: Number(score),
    })
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.status(201).json(data);
});

// ------------------------------------------------------------
// 6. Ambil Ranking / Leaderboard (opsional filter ?level_id=1)
// ------------------------------------------------------------
app.get('/api/scores', async (req, res) => {
  let query = supabase
    .from('student_scores')
    .select('*')
    .order('score', { ascending: false })
    .order('created_at', { ascending: true })
    .limit(20);

  if (req.query.level_id) {
    query = query.eq('level_id', Number(req.query.level_id));
  }

  const { data, error } = await query;

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// ------------------------------------------------------------
// 7. Admin Guru — Ambil semua soal (termasuk valid_answers)
// ------------------------------------------------------------
app.get('/api/admin/problems', async (req, res) => {
  let query = supabase
    .from('problems')
    .select('*')
    .order('level_id', { ascending: true })
    .order('id', { ascending: true });

  if (req.query.level_id) {
    query = query.eq('level_id', Number(req.query.level_id));
  }

  const { data, error } = await query;

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// ------------------------------------------------------------
// 8. Admin Guru — Tambah soal baru
// ------------------------------------------------------------
app.post('/api/admin/problems', async (req, res) => {
  const { level_id, story, cards, valid_answers } = req.body;

  if (!level_id || !story || !Array.isArray(cards) || !Array.isArray(valid_answers)) {
    return res.status(400).json({ error: 'Format soal tidak valid.' });
  }

  const { data, error } = await supabase
    .from('problems')
    .insert({
      level_id: Number(level_id),
      story: story.trim(),
      cards,
      valid_answers,
    })
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.status(201).json(data);
});

// ------------------------------------------------------------
// 9. Admin Guru — Ubah soal berdasarkan ID
// ------------------------------------------------------------
app.put('/api/admin/problems/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { level_id, story, cards, valid_answers } = req.body;

  if (!level_id || !story || !Array.isArray(cards) || !Array.isArray(valid_answers)) {
    return res.status(400).json({ error: 'Format soal tidak valid.' });
  }

  const { data, error } = await supabase
    .from('problems')
    .update({
      level_id: Number(level_id),
      story: story.trim(),
      cards,
      valid_answers,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// ------------------------------------------------------------
// 10. Admin Guru — Hapus soal berdasarkan ID
// ------------------------------------------------------------
app.delete('/api/admin/problems/:id', async (req, res) => {
  const id = Number(req.params.id);

  const { error } = await supabase
    .from('problems')
    .delete()
    .eq('id', id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json({ deleted: true, id });
});

// Di laptop jalankan app.listen; di Vercel cukup diekspor sebagai handler
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server backend Monsakun berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
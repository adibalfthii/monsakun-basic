const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

// Cek apakah isi file .env sudah lengkap sebelum menyambung ke Supabase
if (!supabaseUrl || !supabaseKey) {
  console.error('Error: SUPABASE_URL atau SUPABASE_SECRET_KEY belum diisi di file .env');
  process.exit(1);
}

// Buat objek koneksi Supabase khusus backend (tanpa menyimpan sesi login)
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

module.exports = supabase;
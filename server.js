const express = require('express');
const mysql = require('mysql2/promise');
const app = express();

const db = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '',
  database: 'praktikum_api'
});

app.use(express.static('public'));

app.get('/api/mahasiswa', async (req, res) => {
  const [data] = await db.execute(
    'SELECT nim, nama, prodi FROM mahasiswa ORDER BY nim'
  );
  res.json(data);
});

app.get('/api/mahasiswa/:nim', async (req, res) => {
  const [data] = await db.execute(
    'SELECT nim, nama, prodi FROM mahasiswa WHERE nim = ?',
    [req.params.nim]
  );
  if (data.length === 0) {
    return res.status(404).json({ pesan: 'Mahasiswa tidak ada.' });
  }
  res.json(data[0]);
});

// ===== TUGAS 6: cari berdasarkan prodi =====
app.get('/api/prodi/:prodi', async (req, res) => {
  const [data] = await db.execute(
    'SELECT nim, nama, prodi FROM mahasiswa WHERE prodi = ? ORDER BY nim',
    [req.params.prodi]
  );
  res.json(data);
});
// ===========================================

app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(500).json({ pesan: 'Koneksi atau kueri gagal.' });
});

app.listen(3000, '127.0.0.1', () => {
  console.log('Buka http://127.0.0.1:3000');
});
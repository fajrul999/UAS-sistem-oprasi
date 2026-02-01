const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 80;


const connection = mysql.createConnection({
  host: 'db',
  user: 'root',
  password: 'rootpassword',
  database: 'tugas_db'
});

app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: Arial; text-align: center; margin-top: 50px;">
      <h1>Halo! Tugas Sistem Operasi Berhasil.</h1>
      <p>Aplikasi ini berjalan di dalam <b>Docker Container</b>.</p>
      <p>Web Server: Node.js (Port 80)</p>
      <p>Database: MySQL</p>
      <hr>
      <small>Dibuat oleh Mahasiswa Informatika</small>
    </div>
  `);
});

app.listen(port, () => {
  console.log(`Aplikasi berjalan di port ${port}`);
});
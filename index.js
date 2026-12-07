require('dotenv').config();
const express = require('express');
const os = require('os');
const info = require('./data/informasi.json');

const app = express();
require('./lib/auth')(app, { brand: 'Kelurahan Tamalanrea', warna: '#155e75', slogan: 'Formulir dan arsip surat pengantar tersedia secara digital.', loginBg: '', aksi: {} });
app.use(express.static(__dirname + '/public'));
const PORT = process.env.PORT || 5004;
const HOST = process.env.HOST || '0.0.0.0';
const NC = (process.env.NEXTCLOUD_URL || '').replace(/\/$/, '');
const FOLDER = [process.env.FOLDER_1, process.env.FOLDER_2];
const link = f => `${NC}/index.php/apps/files/?dir=/${encodeURIComponent(f || '')}`;

app.get('/', (req, res) => {
  const baris = info.rak.map(r => `<tr><td><b>${r.nama}</b><br><span style="color:#666;font-size:12px">${r.isi}</span></td>
    <td>${r.akses}</td><td><a href="${link(FOLDER[r.folder])}" target="_blank">Buka folder</a></td></tr>`).join('');
  const news = info.berita.map(b => `<li><span class="d">${b[0]}</span><b>${b[1]}</b>${b[2]}</li>`).join('');
  res.send(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Kelurahan Tamalanrea</title><link rel="stylesheet" href="/style.css"></head><body>
    <div class="head"><div class="in"><div class="logo">Kelurahan Tamalanrea<small>Pusat Dokumen Pelayanan</small></div>
    <div class="tabs"><a class="on" href="/">Beranda</a><a href="${NC}" target="_blank">Dokumen</a><a href="/health">Status</a></div></div></div><section class="hero"><div class="hin"><div><h2>Pelayanan Warga</h2><p>Formulir dan arsip surat pengantar tersedia secara digital.</p><div class="chips"><span>Kec. Tamalanrea</span><span>Loket 08.00&ndash;14.00</span><span>Tanpa antre lama</span></div></div><svg viewBox="0 0 150 150"><polygon points="75,15 140,65 125,65 125,130 25,130 25,65 10,65"/><rect x="62" y="90" width="26" height="40" fill="rgba(0,0,0,.25)"/></svg></div></section>
    <div class="wrap"><div>
      <div class="box"><h3>Folder Pelayanan</h3><table><tr><th>Folder</th><th>Akses</th><th></th></tr>${baris}</table></div>
      <div class="box"><h3>Pengumuman</h3><ul class="news">${news}</ul></div></div>
    <div><div class="box"><h3>Akses Dokumen</h3><div class="bd">Login dengan akun petugas.
      <p><a href="${NC}" target="_blank">Buka Nextcloud &rarr;</a></p>
      <p style="font-size:12px">Alamat server: <span class="url">${NC || '<span class="warn">NEXTCLOUD_URL belum diatur</span>'}</span></p></div></div>
      <div class="box"><h3>Kontak</h3><div class="bd">Loket pelayanan 08.00&ndash;14.00</div></div></div></div>
    <div class="foot">Server ${os.hostname()} &middot; Akses melalui jaringan privat.</div></body></html>`);
});

app.get('/health', (req, res) => res.json({ status: 'ok', nextcloud: NC }));
app.listen(PORT, HOST, () => console.log(`Kelurahan Tamalanrea berjalan di http://${HOST}:${PORT}`));

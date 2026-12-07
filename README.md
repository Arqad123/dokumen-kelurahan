# Kelurahan Tamalanrea

Portal kelurahan yang menautkan petugas ke folder dokumen pelayanan di **Nextcloud**.


## Kebutuhan
- Node.js 20 atau lebih baru
- Nextcloud dengan folder **Formulir** dan **Arsip-Pengantar**

## Konfigurasi
Semua pengaturan ada di file `.env`.

## Menjalankan tanpa Docker
```
npm install
npm start
```
Aplikasi berjalan di port **5004**. Endpoint cek kesehatan: `/health`.

## Tugas
Repository ini **belum memiliki Dockerfile** dan **konfigurasinya belum benar**.
Perbaiki konfigurasi, tulis Dockerfile, lalu jalankan aplikasi sebagai container.

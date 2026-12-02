# SIMM — Sistem Informasi Manajemen Mahasiswa

## Deskripsi
SIMM adalah aplikasi berbasis web untuk membantu pengelolaan data mahasiswa secara mudah dan terstruktur.

Aplikasi ini memiliki dua jenis pengguna, yaitu Admin dan Mahasiswa.

## Fitur Aplikasi

### Admin
- Login admin.
- Melihat daftar mahasiswa.
- Menambahkan data mahasiswa.
- Mengedit data mahasiswa.
- Menghapus data mahasiswa.
- Mencari data mahasiswa.
- Melihat jumlah mahasiswa.
- Mengatur ulang password mahasiswa.

### Mahasiswa
- Login menggunakan NIM dan password.
- Melihat profil pribadi.
- Mengubah password sendiri.

## Teknologi yang Digunakan
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MySQL
- Python
- Docker
- Docker Compose

## Cara Menjalankan Aplikasi

1. Pastikan Docker Desktop sudah berjalan.
2. Buka terminal pada folder project.
3. Jalankan perintah:

```bash
docker compose up -d --build
```

4. Buka browser dan akses:

```text
http://localhost:3000
```

## Database
Aplikasi menggunakan MySQL untuk menyimpan data admin dan mahasiswa.

## Keamanan
- Password disimpan menggunakan hash bcrypt.
- Autentikasi admin menggunakan JWT.
- Password mahasiswa tidak disimpan di localStorage.

## Pengembang
Project ini dibuat sebagai tugas proyek Sistem Informasi Manajemen Mahasiswa.
# Pengujian Sistem SIMM

## 1. Pengujian Login
- Login admin menggunakan username dan password.
- Login mahasiswa menggunakan NIM dan password.
- Sistem menampilkan halaman sesuai jenis pengguna.

## 2. Pengujian Fitur Admin
- Menampilkan data mahasiswa.
- Menambahkan data mahasiswa.
- Mengedit data mahasiswa.
- Menghapus data mahasiswa.
- Mencari data mahasiswa.
- Melakukan reset password mahasiswa.

## 3. Pengujian Fitur Mahasiswa
- Menampilkan profil mahasiswa sesuai akun yang login.
- Mengganti password dengan verifikasi password lama.

## 4. Pengujian Backend dan Database
- Backend berjalan menggunakan Node.js dan Express.
- Data mahasiswa tersimpan di MySQL.
- API menggunakan format JSON.
- Pengujian dilakukan pada fitur tambah, edit, dan hapus data.

## 5. Pengujian Docker
- Database dijalankan melalui container MySQL.
- Backend dijalankan melalui container Node.js.
- Docker Compose digunakan untuk menjalankan kedua layanan.

## Kesimpulan
Fitur utama Sistem Informasi Manajemen Mahasiswa (SIMM) telah diuji dan berjalan sesuai fungsi yang dibuat.
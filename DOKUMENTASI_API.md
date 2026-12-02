# DOKUMENTASI REST API SIMM

## 1. Deskripsi
REST API SIMM (Sistem Informasi Manajemen Mahasiswa) digunakan untuk mengelola data mahasiswa melalui backend Node.js, Express.js, dan database MySQL.

Format pertukaran data menggunakan JSON.

Alamat server lokal:
`http://localhost:3000`

## 2. Daftar Endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/mahasiswa` | Mengambil semua data mahasiswa |
| GET | `/api/mahasiswa/:id` | Mengambil profil mahasiswa |
| POST | `/api/login-mahasiswa` | Login mahasiswa |
| POST | `/api/mahasiswa` | Menambahkan mahasiswa |
| PUT | `/api/mahasiswa/:id` | Mengedit data mahasiswa |
| DELETE | `/api/mahasiswa/:id` | Menghapus mahasiswa |
| PUT | `/api/mahasiswa/:id/password` | Reset password oleh admin |
| PUT | `/api/mahasiswa/:id/ganti-password` | Mengganti password mahasiswa |

## 3. Detail Endpoint

### A. Mengambil Semua Mahasiswa
- Method: GET
- URL: `/api/mahasiswa`
- Fungsi: Menampilkan seluruh data mahasiswa.
- Berhasil: Status 200.

### B. Mengambil Profil Mahasiswa
- Method: GET
- URL: `/api/mahasiswa/:id`
- Fungsi: Mengambil data mahasiswa berdasarkan ID.
- Berhasil: Status 200.
- Jika tidak ditemukan: Status 404.

### C. Login Mahasiswa
- Method: POST
- URL: `/api/login-mahasiswa`
- Body JSON:

```json
{
  "nim": "2371095056",
  "password": "password123"
}
```

- Berhasil: Status 200.
- Data tidak lengkap: Status 400.
- Login gagal: Status 401.
### Login Admin
- Method: POST
- URL: `/api/login-admin`
- Fungsi: Memverifikasi username dan password admin.
- Body JSON:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

- Berhasil: Status 200.
- Data tidak lengkap: Status 400.
- Login gagal: Status 401.
- Jika terjadi kesalahan server: Status 500.

Admin yang berhasil login akan mendapatkan token JWT untuk mengakses fitur khusus admin.

### D. Menambahkan Mahasiswa
- Method: POST
- URL: `/api/mahasiswa`
- Body JSON:

```json
{
  "nim": "2371095056",
  "nama": "Lina Musyarofah",
  "jurusan": "Sistem Informasi",
  "password": "password123"
}
```

- Berhasil: Status 201.
- Data tidak lengkap: Status 400.

Password disimpan dalam bentuk hash menggunakan bcrypt.

### E. Mengedit Data Mahasiswa
- Method: PUT
- URL: `/api/mahasiswa/:id`
- Body JSON:

```json
{
  "nim": "2371095056",
  "nama": "Lina Musyarofah",
  "jurusan": "Sistem Informasi"
}
```

- Berhasil: Status 200.
- Data tidak lengkap: Status 400.
- Mahasiswa tidak ditemukan: Status 404.

### F. Menghapus Mahasiswa
- Method: DELETE
- URL: `/api/mahasiswa/:id`
- Autentikasi: Admin menggunakan JWT.
- Berhasil: Status 200.
- Mahasiswa tidak ditemukan: Status 404.

### G. Reset Password Mahasiswa
- Method: PUT
- URL: `/api/mahasiswa/:id/password`
- Autentikasi: Admin menggunakan JWT.
- Body JSON:

```json
{
  "password": "passwordbaru123"
}
```

- Berhasil: Status 200.
- Password kurang dari 6 karakter: Status 400.
- Mahasiswa tidak ditemukan: Status 404.

### H. Mengganti Password Mahasiswa
- Method: PUT
- URL: `/api/mahasiswa/:id/ganti-password`
- Body JSON:

```json
{
  "passwordLama": "password123",
  "passwordBaru": "passwordbaru123"
}
```

- Berhasil: Status 200.
- Password lama salah: Status 401.
- Data tidak lengkap: Status 400.
- Mahasiswa tidak ditemukan: Status 404.

## 4. Teknologi Backend
- Node.js
- Express.js
- MySQL
- JSON
- bcrypt untuk hashing password
- JWT untuk autentikasi admin

## 5. Penanganan Kesalahan
API menggunakan HTTP status code untuk memberikan informasi hasil permintaan, antara lain:
- 200: Permintaan berhasil.
- 201: Data berhasil dibuat.
- 400: Data atau permintaan tidak valid.
- 401: Autentikasi gagal.
- 404: Data tidak ditemukan.
- 500: Terjadi kesalahan server.

## 6. Pengujian API
Pengujian endpoint dapat dilakukan menggunakan file `backend/tes-api.http` melalui ekst
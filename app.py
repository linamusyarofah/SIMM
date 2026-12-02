from flask import Flask, request, jsonify
from mahasiswa import MahasiswaAktif, daftar_mahasiswa

# Membuat aplikasi Flask
app = Flask(__name__)


# =====================================
# 1. MENAMPILKAN SEMUA MAHASISWA
# =====================================

@app.route('/api/mahasiswa', methods=['GET'])
def get_mahasiswa():
    try:
        data = [
            m.tampilkan_data()
            for m in daftar_mahasiswa
        ]

        return jsonify({
            "status": "success",
            "jumlah": len(data),
            "data": data
        }), 200

    except Exception:
        return jsonify({
            "status": "error",
            "pesan": "Terjadi kesalahan pada server"
        }), 500


# =====================================
# 2. MENAMBAHKAN MAHASISWA
# =====================================

@app.route('/api/mahasiswa', methods=['POST'])
def tambah_mahasiswa():
    try:
        data = request.get_json()

        if not isinstance(data, dict):
            return jsonify({
                "status": "error",
                "pesan": "Data harus berupa JSON object"
            }), 400

        nim = data.get("nim")
        nama = data.get("nama")
        jurusan = data.get("jurusan")

        if not all(
            isinstance(x, str) and x.strip()
            for x in [nim, nama, jurusan]
        ):
            return jsonify({
                "status": "error",
                "pesan": "NIM, nama, dan jurusan wajib diisi"
            }), 400

        nim = nim.strip()
        nama = nama.strip()
        jurusan = jurusan.strip()

        # Mengecek NIM duplikat
        for m in daftar_mahasiswa:
            if m.nim == nim:
                return jsonify({
                    "status": "error",
                    "pesan": "NIM sudah terdaftar"
                }), 409

        mahasiswa = MahasiswaAktif(
            nim, nama, jurusan
        )

        daftar_mahasiswa.append(mahasiswa)

        return jsonify({
            "status": "success",
            "pesan": "Mahasiswa berhasil ditambahkan",
            "data": mahasiswa.tampilkan_data()
        }), 201

    except Exception:
        return jsonify({
            "status": "error",
            "pesan": "Terjadi kesalahan pada server"
        }), 500


# =====================================
# 3. MENCARI MAHASISWA BERDASARKAN NIM
# =====================================

@app.route('/api/mahasiswa/<nim>', methods=['GET'])
def cari_mahasiswa(nim):
    try:
        for m in daftar_mahasiswa:
            if m.nim == nim:
                return jsonify({
                    "status": "success",
                    "data": m.tampilkan_data()
                }), 200

        return jsonify({
            "status": "error",
            "pesan": "Mahasiswa tidak ditemukan"
        }), 404

    except Exception:
        return jsonify({
            "status": "error",
            "pesan": "Terjadi kesalahan pada server"
        }), 500


# =====================================
# 4. MENGUBAH DATA MAHASISWA
# =====================================

@app.route('/api/mahasiswa/<nim>', methods=['PUT'])
def ubah_mahasiswa(nim):
    try:
        data = request.get_json()

        if not isinstance(data, dict):
            return jsonify({
                "status": "error",
                "pesan": "Data harus berupa JSON object"
            }), 400

        nama = data.get("nama")
        jurusan = data.get("jurusan")

        if not all(
            isinstance(x, str) and x.strip()
            for x in [nama, jurusan]
        ):
            return jsonify({
                "status": "error",
                "pesan": "Nama dan jurusan wajib diisi"
            }), 400

        for m in daftar_mahasiswa:
            if m.nim == nim:
                m.nama = nama.strip()
                m.jurusan = jurusan.strip()

                return jsonify({
                    "status": "success",
                    "pesan": "Data berhasil diperbarui",
                    "data": m.tampilkan_data()
                }), 200

        return jsonify({
            "status": "error",
            "pesan": "Mahasiswa tidak ditemukan"
        }), 404

    except Exception:
        return jsonify({
            "status": "error",
            "pesan": "Terjadi kesalahan pada server"
        }), 500


# =====================================
# 5. MENGHAPUS MAHASISWA
# =====================================

@app.route('/api/mahasiswa/<nim>', methods=['DELETE'])
def hapus_mahasiswa(nim):
    try:
        for m in daftar_mahasiswa:
            if m.nim == nim:
                daftar_mahasiswa.remove(m)

                return jsonify({
                    "status": "success",
                    "pesan": "Data berhasil dihapus"
                }), 200

        return jsonify({
            "status": "error",
            "pesan": "Mahasiswa tidak ditemukan"
        }), 404

    except Exception:
        return jsonify({
            "status": "error",
            "pesan": "Terjadi kesalahan pada server"
        }), 500


# =====================================
# MENJALANKAN SERVER
# =====================================

if __name__ == '__main__':
    app.run(debug=True)
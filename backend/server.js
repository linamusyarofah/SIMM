const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
require("dotenv").config();

const app = express();
class Pengguna {
    #passwordHash;

constructor(username, passwordHash) {
    this.username = username;
    this.#passwordHash = passwordHash;
}

async cekPassword(password) {
    return await bcrypt.compare(password, this.#passwordHash);
}
}

class Admin extends Pengguna {
    constructor(username, password) {
        super(username, password);
        this.role = "admin";
    }
}

class Mahasiswa extends Pengguna {
    constructor(nim, password) {
        super(nim, password);
        this.role = "mahasiswa";
    }
}
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server SIMM berhasil berjalan!");
});

const db = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: "root",
    password: "simm123",
    database: "simm_db",
    port: Number(process.env.DB_PORT || 3307),
    allowPublicKeyRetrieval: true
});
function verifikasiAdmin(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            pesan: "Akses ditolak. Silakan login sebagai admin."
        });
    }

    const token = header.split(" ")[1];

    try {
        const data = jwt.verify(token, process.env.JWT_SECRET);

        if (data.role !== "admin") {
            return res.status(403).json({
                pesan: "Khusus admin!"
            });
        }

        req.admin = data;
        next();

    } catch (error) {
        return res.status(401).json({
            pesan: "Token tidak valid atau sudah kedaluwarsa."
        });
    }
}
db.connect((err) => {
    if (err) {
        console.error("Gagal terhubung ke MySQL:", err.message);
        return;
    }

    console.log("Berhasil terhubung ke MySQL!");
});
app.get("/api/mahasiswa", (req, res) => {
    db.query("SELECT id, nim, nama, jurusan FROM mahasiswa", (err, results) => {
        if (err) {
            return res.status(500).json({
                pesan: "Gagal mengambil data mahasiswa"
            });
        }

        res.json(results);
    });
});
app.get("/api/mahasiswa/:id", (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT id, nim, nama, jurusan FROM mahasiswa WHERE id = ?",
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Gagal mengambil profil mahasiswa"
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    pesan: "Mahasiswa tidak ditemukan"
                });
            }

            res.json(results[0]);
        }
    );
});
app.post("/api/login-mahasiswa", (req, res) => {
    const { nim, password } = req.body;

    if (!nim || !password) {
        return res.status(400).json({
            pesan: "NIM dan password wajib diisi"
        });
    }

    db.query(
        "SELECT * FROM mahasiswa WHERE nim = ?",
        [nim],
        async (err, results) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Terjadi kesalahan server"
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    pesan: "NIM atau password salah"
                });
            }

           const mahasiswa = results[0];

const akunMahasiswa = new Mahasiswa(
    mahasiswa.nim,
    mahasiswa.password_hash
);

const cocok = await akunMahasiswa.cekPassword(password);

            if (!cocok) {
                return res.status(401).json({
                    pesan: "NIM atau password salah"
                });
            }

            res.json({
                pesan: "Login berhasil",
                mahasiswa: {
                    id: mahasiswa.id,
                    nim: mahasiswa.nim,
                    nama: mahasiswa.nama,
                    jurusan: mahasiswa.jurusan
                }
            });
        }
    );
});
app.post("/api/mahasiswa", async (req, res) => {
    const { nim, nama, jurusan, password } = req.body;

    if (!nim || !nama || !jurusan || !password) {
        return res.status(400).json({
            pesan: "Semua data harus diisi"
        });
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10);

        db.query(
            "INSERT INTO mahasiswa (nim, nama, jurusan, password_hash) VALUES (?, ?, ?, ?)",
            [nim, nama, jurusan, passwordHash],
            (err, result) => {
                if (err) {
                    return res.status(500).json({
                        pesan: "Gagal menambahkan mahasiswa"
                    });
                }

                res.status(201).json({
                    pesan: "Mahasiswa berhasil ditambahkan",
                    id: result.insertId
                });
            }
        );
    } catch (err) {
        res.status(500).json({
            pesan: "Terjadi kesalahan server"
        });
    }
});
app.put("/api/mahasiswa/:id", (req, res) => {
    const { id } = req.params;
    const { nim, nama, jurusan } = req.body;

    if (!nim || !nama || !jurusan) {
        return res.status(400).json({
            pesan: "Semua data harus diisi"
        });
    }

    db.query(
        "UPDATE mahasiswa SET nim = ?, nama = ?, jurusan = ? WHERE id = ?",
        [nim, nama, jurusan, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Gagal mengedit mahasiswa"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    pesan: "Mahasiswa tidak ditemukan"
                });
            }

            res.json({
                pesan: "Data mahasiswa berhasil diperbarui"
            });
        }
    );
});
app.delete("/api/mahasiswa/:id", verifikasiAdmin, (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM mahasiswa WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Gagal menghapus mahasiswa"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    pesan: "Mahasiswa tidak ditemukan"
                });
            }

            res.json({
                pesan: "Mahasiswa berhasil dihapus"
            });
        }
    );
});
app.put("/api/mahasiswa/:id/password", verifikasiAdmin, async (req, res) => {
    const { id } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6) {
        return res.status(400).json({
            pesan: "Password minimal 6 karakter"
        });
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10);

        db.query(
            "UPDATE mahasiswa SET password_hash = ? WHERE id = ?",
            [passwordHash, id],
            (err, result) => {
                if (err) {
                    return res.status(500).json({
                        pesan: "Gagal mereset password"
                    });
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({
                        pesan: "Mahasiswa tidak ditemukan"
                    });
                }

                res.json({
                    pesan: "Password berhasil direset"
                });
            }
        );
    } catch (error) {
        res.status(500).json({
            pesan: "Terjadi kesalahan server"
        });
    }
});
app.put("/api/mahasiswa/:id/ganti-password", async (req, res) => {
    const { id } = req.params;
    const { passwordLama, passwordBaru } = req.body;

    if (!passwordLama || !passwordBaru) {
        return res.status(400).json({
            pesan: "Semua password wajib diisi"
        });
    }

    if (passwordBaru.length < 6) {
        return res.status(400).json({
            pesan: "Password baru minimal 6 karakter"
        });
    }

    db.query(
        "SELECT * FROM mahasiswa WHERE id = ?",
        [id],
        async (err, results) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Terjadi kesalahan server"
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    pesan: "Mahasiswa tidak ditemukan"
                });
            }

            const data = results[0];

            const cocok = await bcrypt.compare(
                passwordLama,
                data.password_hash
            );

            if (!cocok) {
                return res.status(401).json({
                    pesan: "Password lama salah"
                });
            }

            try {
                const passwordHash = await bcrypt.hash(passwordBaru, 10);

                db.query(
                    "UPDATE mahasiswa SET password_hash = ? WHERE id = ?",
                    [passwordHash, id],
                    (err) => {
                        if (err) {
                            return res.status(500).json({
                                pesan: "Gagal mengganti password"
                            });
                        }

                        res.json({
                            pesan: "Password berhasil diganti"
                        });
                    }
                );
            } catch (error) {
                res.status(500).json({
                    pesan: "Terjadi kesalahan server"
                });
            }
        }
    );
});
app.post("/api/login-admin", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            pesan: "Username dan password wajib diisi"
        });
    }

    db.query(
        "SELECT * FROM admin WHERE username = ?",
        [username],
        async (err, results) => {
            if (err) {
                return res.status(500).json({
                    pesan: "Terjadi kesalahan server"
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    pesan: "Username atau password salah"
                });
            }

           const admin = results[0];

const akunAdmin = new Admin(
    admin.username,
    admin.password_hash
);

const cocok = await akunAdmin.cekPassword(password);

            if (!cocok) {
                return res.status(401).json({
                    pesan: "Username atau password salah"
                });
            }

            const token = jwt.sign(
                {
                    id: admin.id,
                    username: admin.username,
                    role: "admin"
                },
                process.env.JWT_SECRET,
                { expiresIn: "2h" }
            );

            res.json({
                pesan: "Login admin berhasil",
                token: token,
                admin: {
                    id: admin.id,
                    username: admin.username
                }
            });
        }
    );
});
app.listen(3000, () => {
    console.log("Server SIMM berjalan di http://localhost:3000");
});
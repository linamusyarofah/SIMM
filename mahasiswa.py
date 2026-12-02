# =====================================
# SISTEM MANAJEMEN DATA MAHASISWA
# =====================================

# CLASS INDUK
class Mahasiswa:
    def __init__(self, nim, nama, jurusan):
        self.__nim = nim
        self.__nama = nama
        self.__jurusan = jurusan

    # Encapsulation menggunakan property
    @property
    def nim(self):
        return self.__nim

    @property
    def nama(self):
        return self.__nama

    @nama.setter
    def nama(self, nilai):
        self.__nama = nilai

    @property
    def jurusan(self):
        return self.__jurusan

    @jurusan.setter
    def jurusan(self, nilai):
        self.__jurusan = nilai

    def tampilkan_data(self):
        return {
            "nim": self.nim,
            "nama": self.nama,
            "jurusan": self.jurusan
        }


# CLASS TURUNAN (INHERITANCE)
class MahasiswaAktif(Mahasiswa):
    def __init__(self, nim, nama, jurusan):
        super().__init__(nim, nama, jurusan)
        self.status = "Aktif"

    def tampilkan_data(self):
        data = super().tampilkan_data()
        data["status"] = self.status
        return data


# LIST UNTUK MENYIMPAN DATA
daftar_mahasiswa = []


# FUNCTION TAMBAH DATA
def tambah_mahasiswa():
    print("\n=== TAMBAH MAHASISWA ===")

    nim = input("Masukkan NIM: ").strip()

    if not nim:
        print("NIM tidak boleh kosong!")
        return

    # Mengecek NIM duplikat
    for mahasiswa in daftar_mahasiswa:
        if mahasiswa.nim == nim:
            print("NIM sudah terdaftar!")
            return

    nama = input("Masukkan Nama: ").strip()
    jurusan = input("Masukkan Jurusan: ").strip()

    if not nama or not jurusan:
        print("Nama dan jurusan tidak boleh kosong!")
        return

    mahasiswa = MahasiswaAktif(nim, nama, jurusan)
    daftar_mahasiswa.append(mahasiswa)

    print("Data mahasiswa berhasil ditambahkan!")


# FUNCTION MENAMPILKAN DATA
def tampilkan_mahasiswa():
    print("\n=== DAFTAR MAHASISWA ===")

    if not daftar_mahasiswa:
        print("Belum ada data mahasiswa.")
        return

    for mahasiswa in daftar_mahasiswa:
        print(mahasiswa.tampilkan_data())


# FUNCTION MENCARI DATA
def cari_mahasiswa():
    nim = input("Masukkan NIM yang dicari: ").strip()

    for mahasiswa in daftar_mahasiswa:
        if mahasiswa.nim == nim:
            print("Data ditemukan:")
            print(mahasiswa.tampilkan_data())
            return

    print("Mahasiswa tidak ditemukan!")


# FUNCTION MENGUBAH DATA
def ubah_mahasiswa():
    nim = input("Masukkan NIM yang ingin diubah: ").strip()

    for mahasiswa in daftar_mahasiswa:
        if mahasiswa.nim == nim:
            nama_baru = input("Nama baru: ").strip()
            jurusan_baru = input("Jurusan baru: ").strip()

            if not nama_baru or not jurusan_baru:
                print("Data tidak boleh kosong!")
                return

            mahasiswa.nama = nama_baru
            mahasiswa.jurusan = jurusan_baru

            print("Data berhasil diperbarui!")
            return

    print("Mahasiswa tidak ditemukan!")


# FUNCTION MENGHAPUS DATA
def hapus_mahasiswa():
    nim = input("Masukkan NIM yang ingin dihapus: ").strip()

    for mahasiswa in daftar_mahasiswa:
        if mahasiswa.nim == nim:
            daftar_mahasiswa.remove(mahasiswa)
            print("Data berhasil dihapus!")
            return

    print("Mahasiswa tidak ditemukan!")


# PROGRAM UTAMA
def menu_utama():
    while True:
        print("\n================================")
        print(" SISTEM MANAJEMEN DATA MAHASISWA")
        print("================================")
        print("1. Tambah Mahasiswa")
        print("2. Tampilkan Mahasiswa")
        print("3. Cari Mahasiswa")
        print("4. Ubah Mahasiswa")
        print("5. Hapus Mahasiswa")
        print("6. Keluar")

        pilihan = input("Pilih menu (1-6): ")

        if pilihan == "1":
            tambah_mahasiswa()
        elif pilihan == "2":
            tampilkan_mahasiswa()
        elif pilihan == "3":
            cari_mahasiswa()
        elif pilihan == "4":
            ubah_mahasiswa()
        elif pilihan == "5":
            hapus_mahasiswa()
        elif pilihan == "6":
            print("Terima kasih telah menggunakan aplikasi.")
            break
        else:
            print("Pilihan tidak valid!")


# MENJALANKAN PROGRAM
if __name__ == "__main__":
    menu_utama()
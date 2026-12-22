# Kontrak Fungsi Murni

Dokumen ini mencatat kontrak fungsi murni yang dipilih untuk pengujian unit
(Tugas 12 - Testing dan Optimisasi Performa).

## 1. `formatRupiah(angka: number): string`

Lokasi: `src/utils/moneyFormat.ts`

Fungsi mengubah angka menjadi teks nominal Rupiah dengan format locale Indonesia.

- Seharusnya:
  - Angka `0` menghasilkan `Rp 0`.
  - Angka bulat seperti `12500000` menghasilkan `Rp 12.500.000` dengan pemisah ribuan titik dan tanpa desimal.
  - Angka negatif tetap menampilkan tanda minus di depan mata uang, misalnya `-Rp 5.000`.
  - Selalu mengembalikan string dan tidak mengubah nilai argumen.
- Tidak seharusnya:
  - Mengembalikan `NaN` atau melempar error untuk input angka yang valid.
  - Menambahkan atau menghapus digit dari nilai asli.
  - Mengembalikan angka, `null`, atau `undefined`.

## 2. `validasiFormProduk(values: FormProdukValues): HasilValidasiProduk`

Lokasi: `src/utils/validasiProduk.ts`

Fungsi memvalidasi nilai mentah form produk (semua field berupa string) dan
mengembalikan data yang sudah dinormalisasi atau daftar error per field.

- Seharusnya:
  - Menerima nilai valid dan mengembalikan `{ valid: true, data, errors: {} }`.
  - Melakukan trim pada `nama`, `kategori`, dan `deskripsi`; `harga` dikonversi ke bilangan bulat.
  - Menolak `nama`, `kategori`, atau `deskripsi` yang kosong atau hanya spasi.
  - Menolak `harga` kosong, bukan angka, desimal, `NaN`, `Infinity`, atau negatif.
  - Mengembalikan `{ valid: false, data: null, errors }` dengan pesan Bahasa Indonesia per field.
  - Tidak memutasi objek `values` yang diberikan.
- Tidak seharusnya:
  - Meloloskan field kosong atau harga negatif.
  - Mengubah string kosong pada `harga` menjadi `0`.
  - Membaca atau mengubah state React, DOM, atau melakukan request jaringan.

## 3. `hitungRingkasan(produkList): RingkasanProdukData`

Lokasi: `src/utils/ringkasanProduk.ts`

Fungsi menghitung jumlah produk, total nilai, dan rata-rata harga dari daftar produk.

- Seharusnya:
  - Mengembalikan `{ jumlah, totalHarga, rataRata }`.
  - Daftar kosong menghasilkan `{ jumlah: 0, totalHarga: 0, rataRata: 0 }`.
  - Total harga adalah jumlah seluruh `harga`; rata-rata dibulatkan dengan `Math.round`.
  - Input bertipe `ReadonlyArray` sehingga tidak boleh diubah.
- Tidak seharusnya:
  - Menghasilkan `NaN` saat daftar kosong.
  - Memutasi array atau objek produk di dalamnya.
  - Melakukan parse ulang harga dari bentuk string atau memformat mata uang.

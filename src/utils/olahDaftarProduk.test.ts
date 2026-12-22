import { describe, expect, it } from "vitest";
import type { Produk } from "../types";
import { olahDaftarProduk } from "./olahDaftarProduk";

const DAFTAR_PRODUK: Produk[] = [
  {
    id: 1,
    nama: "Sony WH-1000XM5",
    harga: 4299000,
    kategori: "Audio",
    deskripsi: "Headphone wireless dengan noise cancelling.",
    createdAt: "2026-11-25T15:35:04.985Z",
  },
  {
    id: 2,
    nama: "MacBook Air M3",
    harga: 18499000,
    kategori: "Laptop",
    deskripsi: "Laptop tipis dengan baterai 18 jam.",
    createdAt: "2026-11-26T08:00:00.000Z",
  },
  {
    id: 3,
    nama: "Logitech MX Master 3S",
    harga: 1499000,
    kategori: "Aksesoris",
    deskripsi: "Mouse ergonomis untuk kerja harian.",
    createdAt: "2026-11-25T15:35:05.001Z",
  },
];

describe("olahDaftarProduk", () => {
  it("menyaring produk berdasarkan nama tanpa peka huruf besar kecil", () => {
    // Arrange
    const opsi = { kataKunci: "macbook", urutan: "terbaru" as const };

    // Act
    const hasil = olahDaftarProduk(DAFTAR_PRODUK, opsi);

    // Assert
    expect(hasil.map((produk) => produk.nama)).toEqual(["MacBook Air M3"]);
  });

  it("menyaring produk berdasarkan kategori dan deskripsi", () => {
    // Arrange
    const opsi = { kataKunci: "noise", urutan: "terbaru" as const };

    // Act
    const hasil = olahDaftarProduk(DAFTAR_PRODUK, opsi);

    // Assert
    expect(hasil.map((produk) => produk.id)).toEqual([1]);
  });

  it("mengembalikan semua produk ketika kata kunci kosong", () => {
    // Arrange
    const opsi = { kataKunci: "   ", urutan: "terbaru" as const };

    // Act
    const hasil = olahDaftarProduk(DAFTAR_PRODUK, opsi);

    // Assert
    expect(hasil).toHaveLength(DAFTAR_PRODUK.length);
    expect(hasil.map((produk) => produk.id)).toEqual([2, 3, 1]);
  });

  it("mengurutkan produk dari harga terendah dan tertinggi", () => {
    // Arrange
    const kunci = "   ";

    // Act
    const termurah = olahDaftarProduk(DAFTAR_PRODUK, {
      kataKunci: kunci,
      urutan: "harga-rendah",
    });
    const termahal = olahDaftarProduk(DAFTAR_PRODUK, {
      kataKunci: kunci,
      urutan: "harga-tinggi",
    });

    // Assert
    expect(termurah.map((produk) => produk.id)).toEqual([3, 1, 2]);
    expect(termahal.map((produk) => produk.id)).toEqual([2, 1, 3]);
  });

  it("mengurutkan produk berdasarkan nama A-Z", () => {
    // Arrange
    const opsi = { kataKunci: "", urutan: "nama-az" as const };

    // Act
    const hasil = olahDaftarProduk(DAFTAR_PRODUK, opsi);

    // Assert
    expect(hasil.map((produk) => produk.nama)).toEqual([
      "Logitech MX Master 3S",
      "MacBook Air M3",
      "Sony WH-1000XM5",
    ]);
  });

  it("tidak memutasi array produk yang diberikan", () => {
    // Arrange
    const salinan = [...DAFTAR_PRODUK];

    // Act
    olahDaftarProduk(DAFTAR_PRODUK, { kataKunci: "", urutan: "harga-rendah" });

    // Assert
    expect(DAFTAR_PRODUK).toEqual(salinan);
  });
});

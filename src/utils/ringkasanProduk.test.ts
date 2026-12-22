import { describe, expect, it } from "vitest";
import { hitungRingkasan } from "./ringkasanProduk";

describe("hitungRingkasan", () => {
  it("menghitung jumlah, total, dan rata-rata dari daftar produk", () => {
    // Arrange
    const produkList = [
      { harga: 10000000 },
      { harga: 5000000 },
      { harga: 2000000 },
    ];

    // Act
    const hasil = hitungRingkasan(produkList);

    // Assert
    expect(hasil).toEqual({
      jumlah: 3,
      totalHarga: 17000000,
      rataRata: 5666667,
    });
  });

  it("mengembalikan angka nol semua untuk daftar kosong", () => {
    // Arrange
    const produkList: { harga: number }[] = [];

    // Act
    const hasil = hitungRingkasan(produkList);

    // Assert
    expect(hasil).toEqual({ jumlah: 0, totalHarga: 0, rataRata: 0 });
  });

  it("membulatkan rata-rata ketika hasil bagi tidak bulat", () => {
    // Arrange
    const produkList = [{ harga: 1000 }, { harga: 1001 }];

    // Act
    const hasil = hitungRingkasan(produkList);

    // Assert
    expect(hasil).toEqual({ jumlah: 2, totalHarga: 2001, rataRata: 1001 });
  });

  it("tidak memutasi array dan objek produk yang diberikan", () => {
    // Arrange
    const produkList = Object.freeze([
      Object.freeze({ harga: 3000000 }),
      Object.freeze({ harga: 1500000 }),
    ]);
    const salinan = produkList.map((produk) => ({ ...produk }));

    // Act
    hitungRingkasan(produkList);

    // Assert
    expect(produkList).toEqual(salinan);
  });
});

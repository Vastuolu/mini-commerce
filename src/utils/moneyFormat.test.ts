import { describe, expect, it } from "vitest";
import { formatRupiah } from "./moneyFormat";

const SPASI = "\u00a0";

describe("formatRupiah", () => {
  it("memformat harga normal dengan pemisah ribuan", () => {
    // Arrange
    const harga = 12500000;

    // Act
    const hasil = formatRupiah(harga);

    // Assert
    expect(hasil).toBe(`Rp${SPASI}12.500.000`);
  });

  it("memformat angka nol menjadi Rp 0", () => {
    // Arrange
    const harga = 0;

    // Act
    const hasil = formatRupiah(harga);

    // Assert
    expect(hasil).toBe(`Rp${SPASI}0`);
  });

  it("menampilkan tanda minus untuk angka negatif", () => {
    // Arrange
    const harga = -5000;

    // Act
    const hasil = formatRupiah(harga);

    // Assert
    expect(hasil).toBe(`-Rp${SPASI}5.000`);
  });

  it("selalu mengembalikan string tanpa mengubah nilai asli", () => {
    // Arrange
    const harga = 250000;

    // Act
    const hasil = formatRupiah(harga);

    // Assert
    expect(typeof hasil).toBe("string");
    expect(harga).toBe(250000);
  });
});

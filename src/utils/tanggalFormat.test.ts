import { describe, expect, it } from "vitest";
import { formatTanggal } from "./tanggalFormat";

describe("formatTanggal", () => {
  it("memformat tanggal ISO menjadi tanggal Indonesia yang ringkas", () => {
    // Arrange
    const iso = "2026-12-22T08:00:00.000Z";

    // Act
    const hasil = formatTanggal(iso);

    // Assert
    expect(hasil).toBe("22 Des 2026");
  });

  it("mengembalikan teks cadangan ketika tanggal tidak tersedia", () => {
    // Arrange
    const kosong = undefined;
    const tidakValid = "bukan-tanggal";

    // Act
    const hasilKosong = formatTanggal(kosong);
    const hasilTidakValid = formatTanggal(tidakValid);

    // Assert
    expect(hasilKosong).toBe("Tidak tersedia");
    expect(hasilTidakValid).toBe("Tidak tersedia");
  });
});

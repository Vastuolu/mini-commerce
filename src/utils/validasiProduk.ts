import type { ProdukInput } from "../types";

export interface FormProdukValues {
  nama: string;
  harga: string;
  kategori: string;
  deskripsi: string;
}

export type ProdukInputErrors = Partial<Record<keyof ProdukInput, string>>;

export type HasilValidasiProduk =
  | { valid: true; data: ProdukInput; errors: ProdukInputErrors }
  | { valid: false; data: null; errors: ProdukInputErrors };

export function validasiFormProduk(values: FormProdukValues): HasilValidasiProduk {
  const errors: ProdukInputErrors = {};
  const nama = values.nama.trim();
  const kategori = values.kategori.trim();
  const deskripsi = values.deskripsi.trim();
  const hargaMentah = values.harga.trim();

  if (!nama) {
    errors.nama = "Nama produk wajib diisi.";
  }

  let harga: number | null = null;

  if (!hargaMentah) {
    errors.harga = "Harga wajib diisi.";
  } else {
    const angka = Number(hargaMentah);

    if (!Number.isFinite(angka) || !Number.isInteger(angka)) {
      errors.harga = "Harga harus berupa bilangan bulat.";
    } else if (angka < 0) {
      errors.harga = "Harga tidak boleh negatif.";
    } else {
      harga = angka;
    }
  }

  if (!kategori) {
    errors.kategori = "Kategori wajib diisi.";
  }

  if (!deskripsi) {
    errors.deskripsi = "Deskripsi wajib diisi.";
  }

  if (Object.keys(errors).length > 0 || harga === null) {
    return { valid: false, data: null, errors };
  }

  return {
    valid: true,
    data: { nama, harga, kategori, deskripsi },
    errors,
  };
}

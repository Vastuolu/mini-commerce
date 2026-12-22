import type { Produk } from "../types";

export interface RingkasanProdukData {
  jumlah: number;
  totalHarga: number;
  rataRata: number;
}

export function hitungRingkasan(
  produkList: ReadonlyArray<Pick<Produk, "harga">>,
): RingkasanProdukData {
  const jumlah = produkList.length;
  const totalHarga = produkList.reduce((total, produk) => total + produk.harga, 0);
  const rataRata = jumlah > 0 ? Math.round(totalHarga / jumlah) : 0;

  return { jumlah, totalHarga, rataRata };
}

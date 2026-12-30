export interface Produk {
  id: number;
  nama: string;
  harga: number;
  kategori: string;
  deskripsi: string;
  createdAt?: string;
  updatedAt?: string;
}

export type ProdukInput = Omit<Produk, "id" | "createdAt" | "updatedAt">;

export type UpdateProdukInput = Partial<ProdukInput>;

export interface StatistikKategori {
  kategori: string;
  jumlahProduk: number;
  totalNilai: number;
}

export interface StatistikProduk {
  totalProduk: number;
  totalNilai: number;
  rataRataHarga: number;
  hargaTermurah: number;
  hargaTermahal: number;
  perKategori: StatistikKategori[];
}

export type UrutanProduk = "terbaru" | "nama-az" | "harga-rendah" | "harga-tinggi";

export interface HasilEkstrakProdukAI {
  data: ProdukInput;
  peringatan: string[];
}

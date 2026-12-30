import type {
  Produk,
  ProdukInput,
  StatistikProduk,
  UpdateProdukInput,
} from "../types";
import { request } from "./http";

export function ambilProduk(kategori?: string): Promise<Produk[]> {
  const query = kategori ? `?kategori=${encodeURIComponent(kategori)}` : "";

  return request<Produk[]>(`/produk${query}`);
}

export function ambilProdukById(id: number): Promise<Produk> {
  return request<Produk>(`/produk/${id}`);
}

export function ambilStatistik(): Promise<StatistikProduk> {
  return request<StatistikProduk>("/produk/statistik");
}

export function tambahProduk(data: ProdukInput): Promise<Produk> {
  return request<Produk>("/produk", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function hapusProduk(id: number): Promise<Produk> {
  return request<Produk>(`/produk/${id}`, { method: "DELETE" });
}

export function ubahProduk(
  id: number,
  data: UpdateProdukInput,
): Promise<Produk> {
  return request<Produk>(`/produk/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

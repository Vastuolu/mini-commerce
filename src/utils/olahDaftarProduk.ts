import type { Produk, UrutanProduk } from "../types";

export interface OpsiOlahDaftarProduk {
  kataKunci: string;
  urutan: UrutanProduk;
}

function waktuDibuat(produk: Produk): number {
  if (!produk.createdAt) {
    return 0;
  }

  const waktu = Date.parse(produk.createdAt);
  return Number.isNaN(waktu) ? 0 : waktu;
}

export function olahDaftarProduk(
  produkList: ReadonlyArray<Produk>,
  opsi: OpsiOlahDaftarProduk,
): Produk[] {
  const kataKunci = opsi.kataKunci.trim().toLocaleLowerCase("id-ID");
  const hasil = kataKunci
    ? produkList.filter((produk) =>
        [produk.nama, produk.kategori, produk.deskripsi].some((teks) =>
          teks.toLocaleLowerCase("id-ID").includes(kataKunci),
        ),
      )
    : [...produkList];

  switch (opsi.urutan) {
    case "nama-az":
      return hasil.sort((a, b) =>
        a.nama.localeCompare(b.nama, "id-ID", { sensitivity: "base" }),
      );
    case "harga-rendah":
      return hasil.sort((a, b) => a.harga - b.harga);
    case "harga-tinggi":
      return hasil.sort((a, b) => b.harga - a.harga);
    case "terbaru":
    default:
      return hasil.sort((a, b) => {
        const selisihWaktu = waktuDibuat(b) - waktuDibuat(a);
        return selisihWaktu !== 0 ? selisihWaktu : b.id - a.id;
      });
  }
}

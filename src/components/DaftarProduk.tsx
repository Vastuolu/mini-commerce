import { memo, useMemo, useState } from "react";
import KartuProduk from "./KartuProduk";
import type { Produk, UrutanProduk } from "../types";
import { olahDaftarProduk } from "../utils/olahDaftarProduk";

const JUMLAH_TAMPIL_AWAL = 4;

interface DaftarProdukProps {
  produkList: Produk[];
  memuat: boolean;
  kategoriAktif: string | null;
  kataKunci: string;
  urutan: UrutanProduk;
  onUbah: (produk: Produk) => void;
  onHapus: (id: number) => void;
  onDetail: (produk: Produk) => void;
  onResetFilter: () => void;
  onTambah: () => void;
}

const DaftarProduk = memo(function DaftarProduk({
  produkList,
  memuat,
  kategoriAktif,
  kataKunci,
  urutan,
  onUbah,
  onHapus,
  onDetail,
  onResetFilter,
  onTambah,
}: DaftarProdukProps) {
  const [batasTampil, setBatasTampil] = useState(JUMLAH_TAMPIL_AWAL);

  const hasil = useMemo(
    () => olahDaftarProduk(produkList, { kataKunci, urutan }),
    [produkList, kataKunci, urutan],
  );

  const produkTampil = useMemo(
    () => hasil.slice(0, batasTampil),
    [hasil, batasTampil],
  );

  if (memuat) {
    return (
      <div role="status" aria-live="polite">
        <p className="mb-3 text-sm text-stone-600">Memuat produk...</p>
        <div
          aria-hidden="true"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {Array.from({ length: JUMLAH_TAMPIL_AWAL }).map((_, indeks) => (
            <div
              key={indeks}
              className="rounded-md border border-stone-200 bg-white p-4"
            >
              <div className="mb-3 h-5 w-20 rounded bg-stone-200 motion-safe:animate-pulse" />
              <div className="mb-2 h-5 w-3/4 rounded bg-stone-200 motion-safe:animate-pulse" />
              <div className="mb-1 h-4 w-full rounded bg-stone-200 motion-safe:animate-pulse" />
              <div className="mb-4 h-4 w-5/6 rounded bg-stone-200 motion-safe:animate-pulse" />
              <div className="h-6 w-1/2 rounded bg-stone-200 motion-safe:animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (hasil.length === 0) {
    const pencarian = kataKunci.trim();
    const adaFilter = kategoriAktif !== null || pencarian.length > 0;

    let keterangan = "Mulai isi katalog dengan menambahkan produk elektronik pertama Anda.";

    if (adaFilter) {
      if (kategoriAktif && pencarian) {
        keterangan = `Tidak ada produk kategori ${kategoriAktif} yang cocok dengan pencarian "${pencarian}".`;
      } else if (kategoriAktif) {
        keterangan = `Belum ada produk pada kategori ${kategoriAktif}.`;
      } else {
        keterangan = `Tidak ada produk yang cocok dengan pencarian "${pencarian}".`;
      }
    }

    return (
      <div className="rounded-md border border-stone-200 bg-white px-5 py-12 text-center">
        <p className="text-base font-semibold text-stone-800">Belum ada data Produk</p>
        <p className="mx-auto mt-1 max-w-md break-words text-sm text-stone-600">
          {keterangan}
        </p>
        {adaFilter ? (
          <button
            type="button"
            onClick={onResetFilter}
            className="mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-emerald-700 px-4 text-sm font-semibold text-emerald-800 transition-colors duration-150 hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Tampilkan semua produk
          </button>
        ) : (
          <button
            type="button"
            onClick={onTambah}
            className="mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center rounded bg-emerald-800 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Tambah Produk Pertama
          </button>
        )}
      </div>
    );
  }

  const sisaProduk = hasil.length - produkTampil.length;

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {produkTampil.map((produk) => (
          <KartuProduk
            key={produk.id}
            produk={produk}
            onUbah={onUbah}
            onHapus={onHapus}
            onDetail={onDetail}
          />
        ))}
      </div>

      <div className="mt-5 flex flex-col items-center gap-2">
        <p className="text-xs text-stone-600 tabular-nums">
          Menampilkan {produkTampil.length} dari {hasil.length} produk
        </p>
        {sisaProduk > 0 && (
          <button
            type="button"
            onClick={() => setBatasTampil((batas) => batas + JUMLAH_TAMPIL_AWAL)}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-emerald-700 px-4 text-sm font-semibold text-emerald-800 transition-colors duration-150 hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Muat lebih banyak
          </button>
        )}
      </div>
    </div>
  );
});

export default DaftarProduk;

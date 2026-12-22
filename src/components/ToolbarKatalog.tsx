import { memo } from "react";
import { KATEGORI_PRODUK } from "../constants";
import type { UrutanProduk } from "../types";

interface ToolbarKatalogProps {
  kataKunci: string;
  onUbahKataKunci: (nilai: string) => void;
  kategoriAktif: string | null;
  onPilihKategori: (kategori: string | null) => void;
  urutan: UrutanProduk;
  onUbahUrutan: (urutan: UrutanProduk) => void;
  jumlahPerKategori: Record<string, number>;
  totalProduk: number | null;
}

function kelasTombolFilter(aktif: boolean): string {
  const dasar =
    "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded border px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800";

  return aktif
    ? `${dasar} border-emerald-800 bg-emerald-800 text-white`
    : `${dasar} border-stone-400 bg-white text-stone-700 hover:border-emerald-700 hover:text-emerald-800`;
}

function kelasJumlah(aktif: boolean): string {
  return aktif
    ? "text-xs font-semibold text-emerald-100 tabular-nums"
    : "text-xs font-semibold text-stone-500 tabular-nums";
}

const ToolbarKatalog = memo(function ToolbarKatalog({
  kataKunci,
  onUbahKataKunci,
  kategoriAktif,
  onPilihKategori,
  urutan,
  onUbahUrutan,
  jumlahPerKategori,
  totalProduk,
}: ToolbarKatalogProps) {
  return (
    <div className="mb-4 rounded-md border border-stone-200 bg-white p-3 sm:p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <label htmlFor="cari-produk" className="sr-only">
            Cari produk
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
          >
            <circle cx="9" cy="9" r="5.5" />
            <path d="m13.5 13.5 3.5 3.5" strokeLinecap="round" />
          </svg>
          <input
            id="cari-produk"
            type="search"
            value={kataKunci}
            onChange={(e) => onUbahKataKunci(e.target.value)}
            placeholder="Cari nama, kategori, atau deskripsi"
            className="min-h-11 w-full rounded border border-stone-400 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 caret-emerald-800 placeholder:text-stone-500 hover:border-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          />
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="urutan-produk"
            className="shrink-0 text-sm font-medium text-stone-600"
          >
            Urutkan
          </label>
          <select
            id="urutan-produk"
            value={urutan}
            onChange={(e) => onUbahUrutan(e.target.value as UrutanProduk)}
            className="min-h-11 w-full cursor-pointer rounded border border-stone-400 bg-white px-3 py-2 text-sm text-stone-900 hover:border-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 md:w-auto"
          >
            <option value="terbaru">Terbaru</option>
            <option value="nama-az">Nama A-Z</option>
            <option value="harga-rendah">Harga terendah</option>
            <option value="harga-tinggi">Harga tertinggi</option>
          </select>
        </div>
      </div>

      <div
        className="mt-3 flex flex-wrap gap-2 border-t border-stone-200 pt-3"
        role="group"
        aria-label="Filter kategori produk"
      >
        <button
          type="button"
          aria-pressed={kategoriAktif === null}
          onClick={() => onPilihKategori(null)}
          className={kelasTombolFilter(kategoriAktif === null)}
        >
          Semua
          {totalProduk !== null && (
            <span className={kelasJumlah(kategoriAktif === null)}>{totalProduk}</span>
          )}
        </button>

        {KATEGORI_PRODUK.map((kategori) => {
          const aktif = kategoriAktif === kategori;
          const jumlah = jumlahPerKategori[kategori] ?? 0;

          return (
            <button
              key={kategori}
              type="button"
              aria-pressed={aktif}
              onClick={() => onPilihKategori(kategori)}
              className={kelasTombolFilter(aktif)}
            >
              {kategori}
              {totalProduk !== null && (
                <span className={kelasJumlah(aktif)}>{jumlah}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default ToolbarKatalog;

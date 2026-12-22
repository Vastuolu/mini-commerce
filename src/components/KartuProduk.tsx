import { memo } from "react";
import type { Produk } from "../types";
import { formatRupiah } from "../utils/moneyFormat";

interface KartuProdukProps {
  produk: Produk;
  onUbah: (produk: Produk) => void;
  onHapus: (id: number) => void;
  onDetail: (produk: Produk) => void;
}

const KartuProduk = memo(function KartuProduk({
  produk,
  onUbah,
  onHapus,
  onDetail,
}: KartuProdukProps) {
  return (
    <article className="flex h-full flex-col rounded-md border border-stone-200 bg-white p-4 transition-colors duration-150 hover:border-stone-400 focus-within:border-emerald-700">
      <div className="mb-2">
        <span className="inline-flex rounded-sm bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
          {produk.kategori}
        </span>
      </div>

      <h3 className="mb-1 break-words text-base font-bold leading-snug text-stone-900">
        {produk.nama}
      </h3>
      <p className="mb-4 flex-1 break-words text-sm leading-relaxed text-stone-600 line-clamp-3">
        {produk.deskripsi}
      </p>

      <p className="border-t border-stone-100 pt-3 text-base font-bold text-emerald-800 tabular-nums">
        {formatRupiah(produk.harga)}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          aria-label={`Lihat detail ${produk.nama}`}
          onClick={() => onDetail(produk)}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-stone-400 px-2 text-xs font-semibold text-stone-700 transition-colors duration-150 hover:border-stone-600 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600"
        >
          Detail
        </button>
        <button
          type="button"
          aria-label={`Ubah ${produk.nama}`}
          onClick={() => onUbah(produk)}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-emerald-700 px-2 text-xs font-semibold text-emerald-800 transition-colors duration-150 hover:bg-emerald-800 hover:text-white active:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          Ubah
        </button>
        <button
          type="button"
          aria-label={`Hapus ${produk.nama}`}
          onClick={() => onHapus(produk.id)}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-orange-700 px-2 text-xs font-semibold text-orange-700 transition-colors duration-150 hover:bg-orange-700 hover:text-white active:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
        >
          Hapus
        </button>
      </div>
    </article>
  );
});

export default KartuProduk;

import { memo, useMemo, useState } from "react";
import KartuProduk from "./KartuProduk";
import type { Produk } from "../types";

const JUMLAH_TAMPIL_AWAL = 4;

interface DaftarProdukProps {
  produkList: Produk[];
  onUbah: (produk: Produk) => void;
  onHapus: (id: number) => void;
}

const DaftarProduk = memo(function DaftarProduk({
  produkList,
  onUbah,
  onHapus,
}: DaftarProdukProps) {
  const [batasTampil, setBatasTampil] = useState(JUMLAH_TAMPIL_AWAL);
  const produkTampil = useMemo(
    () => produkList.slice(0, batasTampil),
    [produkList, batasTampil],
  );

  if (produkList.length === 0) {
    return (
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Daftar Produk</h2>
        <div className="bg-white rounded-md border border-stone-200 py-10 px-5 text-center">
          <p className="text-stone-500 mb-1">Belum ada data Produk</p>
          <p className="text-sm text-stone-400">
            Gunakan form di atas untuk menambahkan produk pertama Anda.
          </p>
        </div>
      </section>
    );
  }

  const sisaProduk = produkList.length - produkTampil.length;

  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold mb-3">Daftar Produk</h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3 max-sm:grid-cols-1">
        {produkTampil.map((produk) => (
          <KartuProduk
            key={produk.id}
            produk={produk}
            onUbah={onUbah}
            onHapus={onHapus}
          />
        ))}
      </div>

      {sisaProduk > 0 && (
        <div className="mt-4 flex flex-col items-center gap-1">
          <p className="text-xs text-stone-500">
            Menampilkan {produkTampil.length} dari {produkList.length} produk
          </p>
          <button
            type="button"
            onClick={() => setBatasTampil((batas) => batas + JUMLAH_TAMPIL_AWAL)}
            className="min-h-[44px] rounded border border-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-800 cursor-pointer hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-800 focus-visible:outline-offset-1"
          >
            Muat lebih banyak
          </button>
        </div>
      )}
    </section>
  );
});

export default DaftarProduk;

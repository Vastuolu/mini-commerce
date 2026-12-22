import { memo, useMemo } from "react";
import type { Produk, StatistikProduk } from "../types";
import { formatRupiah } from "../utils/moneyFormat";
import { hitungRingkasan } from "../utils/ringkasanProduk";

interface RingkasanProdukProps {
  produkList: Produk[];
  statistik: StatistikProduk | null;
}

const RingkasanProduk = memo(function RingkasanProduk({
  produkList,
  statistik,
}: RingkasanProdukProps) {
  const ringkasanLokal = useMemo(
    () => hitungRingkasan(produkList),
    [produkList],
  );

  const totalProduk = statistik?.totalProduk ?? ringkasanLokal.jumlah;
  const totalNilai = statistik?.totalNilai ?? ringkasanLokal.totalHarga;
  const rataRata = statistik?.rataRataHarga ?? ringkasanLokal.rataRata;

  const kelasGrid = statistik
    ? "grid grid-cols-2 gap-px bg-stone-200 lg:grid-cols-4"
    : "grid grid-cols-1 gap-px bg-stone-200 sm:grid-cols-3";

  return (
    <section aria-labelledby="judul-ringkasan" className="mb-8">
      <div className="overflow-hidden rounded-md border border-stone-200 bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 px-4 py-4 sm:px-5">
          <h2
            id="judul-ringkasan"
            className="text-lg font-semibold tracking-tight text-stone-900"
          >
            Ringkasan Katalog
          </h2>
          <p className="text-xs text-stone-500">Data seluruh katalog produk</p>
        </div>

        <dl className={kelasGrid}>
          <div className="bg-white px-3 py-3 sm:px-5 sm:py-4">
            <dt className="text-xs font-semibold text-stone-500">Total Produk</dt>
            <dd className="mt-1 text-lg font-bold tracking-tight text-emerald-800 tabular-nums sm:text-xl">
              {totalProduk}
            </dd>
          </div>

          <div className="bg-white px-3 py-3 sm:px-5 sm:py-4">
            <dt className="text-xs font-semibold text-stone-500">Total Nilai</dt>
            <dd className="mt-1 text-lg font-bold tracking-tight text-emerald-800 tabular-nums sm:text-xl">
              {formatRupiah(totalNilai)}
            </dd>
          </div>

          <div className="bg-white px-3 py-3 sm:px-5 sm:py-4">
            <dt className="text-xs font-semibold text-stone-500">Rata-rata Harga</dt>
            <dd className="mt-1 text-lg font-bold tracking-tight text-emerald-800 tabular-nums sm:text-xl">
              {formatRupiah(rataRata)}
            </dd>
          </div>

          {statistik && (
            <div className="bg-white px-3 py-3 sm:px-5 sm:py-4">
              <dt className="text-xs font-semibold text-stone-500">Kisaran Harga</dt>
              <dd className="mt-1">
                <span className="block text-lg font-bold tracking-tight text-emerald-800 tabular-nums sm:text-xl">
                  {formatRupiah(statistik.hargaTermurah)}
                </span>
                <span className="mt-0.5 block text-xs text-stone-500 tabular-nums">
                  hingga {formatRupiah(statistik.hargaTermahal)}
                </span>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
});

export default RingkasanProduk;

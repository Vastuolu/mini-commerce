import { useCallback, useEffect, useRef, useState } from "react";
import { ambilProdukById } from "../api/produk";
import type { Produk } from "../types";
import { formatRupiah } from "../utils/moneyFormat";
import { formatTanggal } from "../utils/tanggalFormat";

interface DetailProdukProps {
  produkAwal: Produk;
  onTutup: () => void;
  onUbah: (produk: Produk) => void;
}

function DetailProduk({ produkAwal, onTutup, onUbah }: DetailProdukProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [produk, setProduk] = useState<Produk | null>(null);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState<string | null>(null);
  const [versiMuat, setVersiMuat] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  useEffect(() => {
    let aktif = true;

    ambilProdukById(produkAwal.id)
      .then((data) => {
        if (aktif) {
          setProduk(data);
        }
      })
      .catch((error: unknown) => {
        if (aktif) {
          setPesanError(
            error instanceof Error
              ? error.message
              : "Gagal memuat detail produk.",
          );
        }
      })
      .finally(() => {
        if (aktif) {
          setMemuat(false);
        }
      });

    return () => {
      aktif = false;
    };
  }, [produkAwal.id, versiMuat]);

  const handleCobaLagi = useCallback(() => {
    setMemuat(true);
    setPesanError(null);
    setVersiMuat((versi) => versi + 1);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="judul-detail-produk"
      className="m-auto max-h-[calc(100vh-2rem)] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto rounded-md border border-stone-200 bg-white p-0 text-stone-900 backdrop:bg-stone-900/40"
      onCancel={(e) => {
        e.preventDefault();
        onTutup();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onTutup();
        }
      }}
    >
      <div className="p-5">
        <div className="mb-4">
          <h2
            id="judul-detail-produk"
            className="text-lg font-semibold tracking-tight"
          >
            Detail Produk
          </h2>
          <p className="mt-0.5 text-sm text-stone-600">
            Informasi lengkap produk dari katalog.
          </p>
        </div>

        {memuat && (
          <div role="status" aria-live="polite">
            <p className="mb-3 text-sm text-stone-600">Memuat detail produk...</p>
            <div aria-hidden="true" className="space-y-3">
              <div className="h-5 w-24 rounded bg-stone-200 motion-safe:animate-pulse" />
              <div className="h-7 w-2/3 rounded bg-stone-200 motion-safe:animate-pulse" />
              <div className="h-8 w-1/2 rounded bg-stone-200 motion-safe:animate-pulse" />
              <div className="h-20 w-full rounded bg-stone-200 motion-safe:animate-pulse" />
            </div>
          </div>
        )}

        {!memuat && pesanError && (
          <div
            role="alert"
            className="rounded border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-900"
          >
            <p>{pesanError}</p>
            <button
              type="button"
              onClick={handleCobaLagi}
              className="mt-2 inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-orange-700 px-3 text-xs font-semibold text-orange-700 transition-colors duration-150 hover:bg-orange-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
            >
              Coba lagi
            </button>
          </div>
        )}

        {!memuat && !pesanError && produk && (
          <>
            <span className="inline-flex rounded-sm bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
              {produk.kategori}
            </span>
            <h3 className="mt-2 break-words text-xl font-bold tracking-tight text-stone-900">
              {produk.nama}
            </h3>
            <p className="mt-1 text-2xl font-bold text-emerald-800 tabular-nums">
              {formatRupiah(produk.harga)}
            </p>
            <p className="mt-4 whitespace-pre-line break-words text-sm leading-relaxed text-stone-700">
              {produk.deskripsi}
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-stone-200 pt-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold text-stone-500">
                  Ditambahkan
                </dt>
                <dd className="mt-0.5 text-stone-800">
                  {formatTanggal(produk.createdAt)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500">
                  Terakhir diperbarui
                </dt>
                <dd className="mt-0.5 text-stone-800">
                  {formatTanggal(produk.updatedAt)}
                </dd>
              </div>
            </dl>
          </>
        )}

        <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-stone-200 pt-4">
          <button
            type="button"
            onClick={onTutup}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-stone-400 px-4 text-sm font-semibold text-stone-700 transition-colors duration-150 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600"
          >
            Tutup
          </button>
          {!memuat && !pesanError && produk && (
            <button
              type="button"
              onClick={() => onUbah(produk)}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded bg-emerald-800 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            >
              Ubah Produk
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default DetailProduk;

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { KATEGORI_PRODUK } from "../constants";
import type { Produk, ProdukInput, UpdateProdukInput } from "../types";
import {
  validasiFormProduk,
  type ProdukInputErrors,
} from "../utils/validasiProduk";

interface FormUbahProdukProps {
  produk: Produk;
  sedangMenyimpan: boolean;
  onSimpan: (id: number, data: UpdateProdukInput) => Promise<void>;
  onBatal: () => void;
}

const URUTAN_FIELD: Array<keyof ProdukInput> = [
  "nama",
  "harga",
  "kategori",
  "deskripsi",
];

function kelasInput(adaError: boolean): string {
  const dasar =
    "min-h-11 w-full rounded border bg-white px-3 py-2 text-sm text-stone-900 caret-emerald-800 hover:border-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-500";

  return adaError
    ? `${dasar} border-orange-700 focus-visible:outline-orange-700`
    : `${dasar} border-stone-400 focus-visible:outline-emerald-800`;
}

function FormUbahProduk({
  produk,
  sedangMenyimpan,
  onSimpan,
  onBatal,
}: FormUbahProdukProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [nama, setNama] = useState(produk.nama);
  const [harga, setHarga] = useState(String(produk.harga));
  const [kategori, setKategori] = useState(produk.kategori);
  const [deskripsi, setDeskripsi] = useState(produk.deskripsi);
  const [errors, setErrors] = useState<ProdukInputErrors>({});
  const [pesanError, setPesanError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const bersihkanError = (field: keyof ProdukInputErrors) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const hasil = validasiFormProduk({ nama, harga, kategori, deskripsi });

    if (!hasil.valid) {
      setErrors(hasil.errors);
      setPesanError(null);

      const fieldPertama = URUTAN_FIELD.find((field) => hasil.errors[field]);
      if (fieldPertama) {
        document.getElementById(`ubah-${fieldPertama}`)?.focus();
      }
      return;
    }

    setErrors({});
    setPesanError(null);

    try {
      await onSimpan(produk.id, hasil.data);
      onBatal();
    } catch (error) {
      setPesanError(
        error instanceof Error ? error.message : "Gagal menyimpan perubahan.",
      );
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="judul-ubah-produk"
      className="m-auto max-h-[calc(100vh-2rem)] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto rounded-md border border-stone-200 bg-white p-0 text-stone-900 shadow-xl backdrop:bg-stone-900/40"
      onCancel={(e) => {
        e.preventDefault();
        if (!sedangMenyimpan) {
          onBatal();
        }
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current && !sedangMenyimpan) {
          onBatal();
        }
      }}
    >
      <form noValidate className="p-5" onSubmit={handleSubmit}>
        <div className="mb-4">
          <h2
            id="judul-ubah-produk"
            className="text-lg font-semibold tracking-tight"
          >
            Ubah Produk
          </h2>
          <p className="mt-0.5 break-words text-sm text-stone-600">
            Perbarui data {produk.nama}.
          </p>
        </div>

        {pesanError && (
          <p
            role="alert"
            className="mb-4 rounded border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-900"
          >
            {pesanError}
          </p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="ubah-nama"
              className="text-sm font-semibold text-stone-700"
            >
              Nama Produk
            </label>
            <input
              id="ubah-nama"
              type="text"
              aria-invalid={errors.nama ? true : undefined}
              aria-describedby={errors.nama ? "ubah-nama-error" : undefined}
              className={kelasInput(Boolean(errors.nama))}
              value={nama}
              onChange={(e) => {
                setNama(e.target.value);
                bersihkanError("nama");
              }}
              disabled={sedangMenyimpan}
            />
            {errors.nama && (
              <p
                id="ubah-nama-error"
                className="text-xs font-medium text-orange-700"
              >
                {errors.nama}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="ubah-harga"
              className="text-sm font-semibold text-stone-700"
            >
              Harga (Rp)
            </label>
            <input
              id="ubah-harga"
              type="number"
              inputMode="numeric"
              min="0"
              aria-invalid={errors.harga ? true : undefined}
              aria-describedby={errors.harga ? "ubah-harga-error" : undefined}
              className={kelasInput(Boolean(errors.harga))}
              value={harga}
              onChange={(e) => {
                setHarga(e.target.value);
                bersihkanError("harga");
              }}
              disabled={sedangMenyimpan}
            />
            {errors.harga && (
              <p
                id="ubah-harga-error"
                className="text-xs font-medium text-orange-700"
              >
                {errors.harga}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="ubah-kategori"
              className="text-sm font-semibold text-stone-700"
            >
              Kategori
            </label>
            <select
              id="ubah-kategori"
              aria-invalid={errors.kategori ? true : undefined}
              aria-describedby={
                errors.kategori ? "ubah-kategori-error" : undefined
              }
              className={`${kelasInput(Boolean(errors.kategori))} cursor-pointer`}
              value={kategori}
              onChange={(e) => {
                setKategori(e.target.value);
                bersihkanError("kategori");
              }}
              disabled={sedangMenyimpan}
            >
              {KATEGORI_PRODUK.map((kat) => (
                <option key={kat} value={kat}>
                  {kat}
                </option>
              ))}
            </select>
            {errors.kategori && (
              <p
                id="ubah-kategori-error"
                className="text-xs font-medium text-orange-700"
              >
                {errors.kategori}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label
              htmlFor="ubah-deskripsi"
              className="text-sm font-semibold text-stone-700"
            >
              Deskripsi
            </label>
            <textarea
              id="ubah-deskripsi"
              rows={3}
              aria-invalid={errors.deskripsi ? true : undefined}
              aria-describedby={
                errors.deskripsi ? "ubah-deskripsi-error" : undefined
              }
              className={`${kelasInput(Boolean(errors.deskripsi))} resize-y`}
              value={deskripsi}
              onChange={(e) => {
                setDeskripsi(e.target.value);
                bersihkanError("deskripsi");
              }}
              disabled={sedangMenyimpan}
            />
            {errors.deskripsi && (
              <p
                id="ubah-deskripsi-error"
                className="text-xs font-medium text-orange-700"
              >
                {errors.deskripsi}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onBatal}
            disabled={sedangMenyimpan}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-stone-400 px-4 text-sm font-semibold text-stone-700 transition-colors duration-150 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600 disabled:cursor-not-allowed disabled:text-stone-400"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={sedangMenyimpan}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded bg-emerald-800 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-not-allowed disabled:bg-stone-400"
          >
            {sedangMenyimpan ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default FormUbahProduk;

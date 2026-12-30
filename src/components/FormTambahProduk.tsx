import { useState } from "react";
import type { FormEvent } from "react";
import { ekstrakProdukDariTeks } from "../api/ai";
import { KATEGORI_PRODUK } from "../constants";
import type { ProdukInput } from "../types";
import {
  validasiFormProduk,
  type ProdukInputErrors,
} from "../utils/validasiProduk";

interface FormTambahProdukProps {
  onTambahProduk: (produk: ProdukInput) => Promise<boolean>;
  sedangMenyimpan: boolean;
}

const URUTAN_FIELD: Array<keyof ProdukInput> = [
  "nama",
  "harga",
  "kategori",
  "deskripsi",
];

function kelasInput(adaError: boolean): string {
  const dasar =
    "min-h-11 w-full rounded border bg-white px-3 py-2 text-sm text-stone-900 caret-emerald-800 placeholder:text-stone-500 hover:border-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-500";

  return adaError
    ? `${dasar} border-orange-700 focus-visible:outline-orange-700`
    : `${dasar} border-stone-400 focus-visible:outline-emerald-800`;
}

function FormTambahProduk({
  onTambahProduk,
  sedangMenyimpan,
}: FormTambahProdukProps) {
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("Smartphone");
  const [deskripsi, setDeskripsi] = useState("");
  const [errors, setErrors] = useState<ProdukInputErrors>({});
  const [pesanSukses, setPesanSukses] = useState<string | null>(null);
  const [teksAI, setTeksAI] = useState("");
  const [menyusunDraf, setMenyusunDraf] = useState(false);
  const [errorAI, setErrorAI] = useState<string | null>(null);
  const [peringatanAI, setPeringatanAI] = useState<string[]>([]);
  const [pesanDraf, setPesanDraf] = useState<string | null>(null);

  const sibuk = sedangMenyimpan || menyusunDraf;

  const bersihkanError = (field: keyof ProdukInputErrors) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    setPesanSukses(null);
  };

  const handleEkstrakAI = async () => {
    const teks = teksAI.trim();

    if (!teks) {
      setErrorAI("Tulis teks produk terlebih dahulu sebelum meminta draf AI.");
      return;
    }

    setMenyusunDraf(true);
    setErrorAI(null);
    setPeringatanAI([]);
    setPesanDraf(null);
    setPesanSukses(null);

    try {
      const hasil = await ekstrakProdukDariTeks(teks);

      setNama(hasil.data.nama);
      setHarga(String(hasil.data.harga));
      setKategori(hasil.data.kategori);
      setDeskripsi(hasil.data.deskripsi);
      setErrors({});
      setPeringatanAI(hasil.peringatan);
      setPesanDraf(
        "Draf AI sudah mengisi form. Periksa dan ubah bila perlu, lalu klik Tambah Produk untuk menyimpan.",
      );
      document.getElementById("tambah-nama")?.focus();
    } catch (error) {
      setErrorAI(
        error instanceof Error ? error.message : "Gagal menyusun draf dengan AI.",
      );
    } finally {
      setMenyusunDraf(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const hasil = validasiFormProduk({ nama, harga, kategori, deskripsi });

    if (!hasil.valid) {
      setErrors(hasil.errors);
      setPesanSukses(null);

      const fieldPertama = URUTAN_FIELD.find((field) => hasil.errors[field]);
      if (fieldPertama) {
        document.getElementById(`tambah-${fieldPertama}`)?.focus();
      }
      return;
    }

    setErrors({});
    setPesanSukses(null);

    const berhasil = await onTambahProduk(hasil.data);

    if (berhasil) {
      setNama("");
      setHarga("");
      setKategori("Smartphone");
      setDeskripsi("");
      setTeksAI("");
      setErrorAI(null);
      setPeringatanAI([]);
      setPesanDraf(null);
      setPesanSukses("Produk berhasil ditambahkan ke katalog.");
    }
  };

  return (
    <section
      aria-labelledby="judul-tambah-produk"
      className="rounded-md border border-stone-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-4">
        <h3
          id="judul-tambah-produk"
          className="text-base font-semibold text-stone-900"
        >
          Tambah Produk Baru
        </h3>
        <p className="mt-0.5 text-sm text-stone-600">
          Isi data produk elektronik yang akan masuk ke katalog.
        </p>
      </div>

      <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 p-4">
        <div className="mb-2">
          <h4 className="text-sm font-semibold text-stone-900">
            Bantu Isi dengan AI
          </h4>
          <p className="mt-0.5 text-xs text-stone-600">
            Tulis deskripsi produk bebas, lalu AI akan mengisi form di bawah sebagai draf. Periksa dulu sebelum menyimpan.
          </p>
        </div>

        <label
          htmlFor="tambah-teks-ai"
          className="text-sm font-semibold text-stone-700"
        >
          Teks Produk Bebas
        </label>
        <textarea
          id="tambah-teks-ai"
          rows={2}
          maxLength={500}
          placeholder="Contoh: Samsung Galaxy S24 Ultra 256GB baru segel, harga 21 juta, garansi resmi"
          aria-describedby="tambah-teks-ai-hitung"
          className="mt-1 min-h-11 w-full resize-y rounded border border-stone-400 bg-white px-3 py-2 text-sm text-stone-900 caret-emerald-800 placeholder:text-stone-500 hover:border-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-500"
          value={teksAI}
          onChange={(e) => {
            setTeksAI(e.target.value);
            setErrorAI(null);
          }}
          disabled={sedangMenyimpan || menyusunDraf}
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p id="tambah-teks-ai-hitung" className="text-xs text-stone-500 tabular-nums">
            {teksAI.length}/500 karakter
          </p>
          <button
            type="button"
            onClick={() => void handleEkstrakAI()}
            disabled={sedangMenyimpan || menyusunDraf || !teksAI.trim()}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded border border-emerald-800 bg-white px-4 text-sm font-semibold text-emerald-800 transition-colors duration-150 hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-not-allowed disabled:border-stone-400 disabled:text-stone-400 disabled:hover:bg-white"
          >
            {menyusunDraf ? "Menyusun draf..." : "Isi Form dengan AI"}
          </button>
        </div>

        {errorAI && (
          <p
            role="alert"
            className="mt-3 rounded border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-orange-900"
          >
            {errorAI}
          </p>
        )}

        {pesanDraf && (
          <p
            role="status"
            className="mt-3 rounded border border-emerald-300 bg-white px-3 py-2 text-sm text-emerald-900"
          >
            {pesanDraf}
          </p>
        )}

        {peringatanAI.length > 0 && (
          <div className="mt-3 rounded border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-700">
            <p className="font-semibold text-stone-800">
              Sebagian draf memakai nilai bawaan:
            </p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs">
              {peringatanAI.map((pesan, indeks) => (
                <li key={`${indeks}-${pesan}`}>{pesan}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {pesanSukses && (
        <p
          role="status"
          className="mb-4 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900"
        >
          {pesanSukses}
        </p>
      )}

      <form
        noValidate
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="tambah-nama"
            className="text-sm font-semibold text-stone-700"
          >
            Nama Produk
          </label>
          <input
            id="tambah-nama"
            type="text"
            placeholder="Contoh: Samsung Galaxy S24"
            autoFocus
            aria-invalid={errors.nama ? true : undefined}
            aria-describedby={errors.nama ? "tambah-nama-error" : undefined}
            className={kelasInput(Boolean(errors.nama))}
            value={nama}
            onChange={(e) => {
              setNama(e.target.value);
              bersihkanError("nama");
            }}
            disabled={sibuk}
          />
          {errors.nama && (
            <p
              id="tambah-nama-error"
              className="text-xs font-medium text-orange-700"
            >
              {errors.nama}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="tambah-harga"
            className="text-sm font-semibold text-stone-700"
          >
            Harga (Rp)
          </label>
          <input
            id="tambah-harga"
            type="number"
            inputMode="numeric"
            placeholder="Contoh: 12500000"
            min="0"
            aria-invalid={errors.harga ? true : undefined}
            aria-describedby={errors.harga ? "tambah-harga-error" : undefined}
            className={kelasInput(Boolean(errors.harga))}
            value={harga}
            onChange={(e) => {
              setHarga(e.target.value);
              bersihkanError("harga");
            }}
            disabled={sibuk}
          />
          {errors.harga && (
            <p
              id="tambah-harga-error"
              className="text-xs font-medium text-orange-700"
            >
              {errors.harga}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="tambah-kategori"
            className="text-sm font-semibold text-stone-700"
          >
            Kategori
          </label>
          <select
            id="tambah-kategori"
            aria-invalid={errors.kategori ? true : undefined}
            aria-describedby={errors.kategori ? "tambah-kategori-error" : undefined}
            className={`${kelasInput(Boolean(errors.kategori))} cursor-pointer`}
            value={kategori}
            onChange={(e) => {
              setKategori(e.target.value);
              bersihkanError("kategori");
            }}
            disabled={sibuk}
          >
            {KATEGORI_PRODUK.map((kat) => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}
          </select>
          {errors.kategori && (
            <p
              id="tambah-kategori-error"
              className="text-xs font-medium text-orange-700"
            >
              {errors.kategori}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="tambah-deskripsi"
            className="text-sm font-semibold text-stone-700"
          >
            Deskripsi
          </label>
          <textarea
            id="tambah-deskripsi"
            placeholder="Deskripsi singkat produk..."
            rows={3}
            aria-invalid={errors.deskripsi ? true : undefined}
            aria-describedby={
              errors.deskripsi ? "tambah-deskripsi-error" : undefined
            }
            className={`${kelasInput(Boolean(errors.deskripsi))} resize-y`}
            value={deskripsi}
            onChange={(e) => {
              setDeskripsi(e.target.value);
              bersihkanError("deskripsi");
            }}
            disabled={sibuk}
          />
          {errors.deskripsi && (
            <p
              id="tambah-deskripsi-error"
              className="text-xs font-medium text-orange-700"
            >
              {errors.deskripsi}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-stone-500">Semua kolom wajib diisi.</p>
          <button
            type="submit"
            disabled={sibuk}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded bg-emerald-800 px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-not-allowed disabled:bg-stone-400"
          >
            {sedangMenyimpan ? "Menyimpan..." : "Tambah Produk"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default FormTambahProduk;

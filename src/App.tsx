import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import RingkasanProduk from "./components/RingkasanProduk";
import ToolbarKatalog from "./components/ToolbarKatalog";
import FormTambahProduk from "./components/FormTambahProduk";
import DaftarProduk from "./components/DaftarProduk";
import MemuatKatalog from "./components/MemuatKatalog";
import type {
  Produk,
  ProdukInput,
  StatistikProduk,
  UpdateProdukInput,
  UrutanProduk,
} from "./types";
import {
  ambilProduk,
  ambilStatistik,
  hapusProduk,
  tambahProduk,
  ubahProduk,
} from "./api/produk";

const FormUbahProduk = lazy(() => import("./components/FormUbahProduk"));
const DetailProduk = lazy(() => import("./components/DetailProduk"));

function pesanDariError(error: unknown, cadangan: string): string {
  return error instanceof Error ? error.message : cadangan;
}

function App() {
  const [produkList, setProdukList] = useState<Produk[]>([]);
  const [statistik, setStatistik] = useState<StatistikProduk | null>(null);
  const [kategoriAktif, setKategoriAktif] = useState<string | null>(null);
  const [kataKunci, setKataKunci] = useState("");
  const [urutan, setUrutan] = useState<UrutanProduk>("terbaru");
  const [memuat, setMemuat] = useState(true);
  const [siap, setSiap] = useState(false);
  const [versiMuat, setVersiMuat] = useState(0);
  const [menyimpan, setMenyimpan] = useState(false);
  const [menyimpanEdit, setMenyimpanEdit] = useState(false);
  const [produkDiedit, setProdukDiedit] = useState<Produk | null>(null);
  const [produkDetail, setProdukDetail] = useState<Produk | null>(null);
  const [formTambahTerbuka, setFormTambahTerbuka] = useState(false);
  const [pesanError, setPesanError] = useState<string | null>(null);

  useEffect(() => {
    let aktif = true;

    ambilProduk(kategoriAktif ?? undefined)
      .then((data) => {
        if (aktif) {
          setProdukList(data);
        }
      })
      .catch((error: unknown) => {
        if (aktif) {
          setProdukList([]);
          setPesanError(
            (sebelumnya) =>
              sebelumnya ?? pesanDariError(error, "Gagal memuat produk."),
          );
        }
      })
      .finally(() => {
        if (aktif) {
          setMemuat(false);
          setSiap(true);
        }
      });

    return () => {
      aktif = false;
    };
  }, [kategoriAktif, versiMuat]);

  const muatStatistik = useCallback(async () => {
    try {
      setStatistik(await ambilStatistik());
    } catch (error) {
      setPesanError(
        (sebelumnya) =>
          sebelumnya ?? pesanDariError(error, "Gagal memuat ringkasan katalog."),
      );
    }
  }, []);

  useEffect(() => {
    let aktif = true;

    ambilStatistik()
      .then((data) => {
        if (aktif) {
          setStatistik(data);
        }
      })
      .catch((error: unknown) => {
        if (aktif) {
          setPesanError(
            (sebelumnya) =>
              sebelumnya ??
              pesanDariError(error, "Gagal memuat ringkasan katalog."),
          );
        }
      });

    return () => {
      aktif = false;
    };
  }, [versiMuat]);

  const handleCobaLagi = useCallback(() => {
    setPesanError(null);
    setMemuat(true);
    setVersiMuat((versi) => versi + 1);
  }, []);

  const handlePilihKategori = useCallback(
    (kategori: string | null) => {
      if (kategori === kategoriAktif) {
        return;
      }

      setPesanError(null);
      setMemuat(true);
      setKategoriAktif(kategori);
    },
    [kategoriAktif],
  );

  const handleResetFilter = useCallback(() => {
    setPesanError(null);

    if (kategoriAktif !== null) {
      setMemuat(true);
      setKategoriAktif(null);
    }

    setKataKunci("");
  }, [kategoriAktif]);

  const handleTambahProduk = useCallback(
    async (produkBaru: ProdukInput) => {
      setMenyimpan(true);
      setPesanError(null);

      try {
        const produk = await tambahProduk(produkBaru);

        if (kategoriAktif && produk.kategori !== kategoriAktif) {
          setMemuat(true);
          setKategoriAktif(null);
        } else {
          setProdukList((prev) => [produk, ...prev]);
        }

        setKataKunci("");
        void muatStatistik();
        return true;
      } catch (error) {
        setPesanError(pesanDariError(error, "Gagal menambah produk."));
        return false;
      } finally {
        setMenyimpan(false);
      }
    },
    [kategoriAktif, muatStatistik],
  );

  const handleUbahProduk = useCallback(
    async (id: number, data: UpdateProdukInput) => {
      setMenyimpanEdit(true);
      setPesanError(null);

      try {
        const produkDiperbarui = await ubahProduk(id, data);

        setProdukList((prev) =>
          kategoriAktif && produkDiperbarui.kategori !== kategoriAktif
            ? prev.filter((produk) => produk.id !== id)
            : prev.map((produk) => (produk.id === id ? produkDiperbarui : produk)),
        );
        void muatStatistik();
      } finally {
        setMenyimpanEdit(false);
      }
    },
    [kategoriAktif, muatStatistik],
  );

  const handleHapusProduk = useCallback(
    async (id: number) => {
      const produk = produkList.find((item) => item.id === id);
      const label = produk ? `"${produk.nama}"` : "ini";

      if (
        !window.confirm(
          `Hapus produk ${label} dari katalog? Tindakan ini tidak dapat dibatalkan.`,
        )
      ) {
        return;
      }

      setPesanError(null);

      try {
        await hapusProduk(id);
        setProdukList((prev) => prev.filter((produk) => produk.id !== id));
        void muatStatistik();
      } catch (error) {
        setPesanError(pesanDariError(error, "Gagal menghapus produk."));
      }
    },
    [produkList, muatStatistik],
  );

  const handlePilihUbah = useCallback((produk: Produk) => {
    setProdukDetail(null);
    setProdukDiedit(produk);
  }, []);

  const handleBatalUbah = useCallback(() => {
    setProdukDiedit(null);
  }, []);

  const handleLihatDetail = useCallback((produk: Produk) => {
    setProdukDiedit(null);
    setProdukDetail(produk);
  }, []);

  const handleTutupDetail = useCallback(() => {
    setProdukDetail(null);
  }, []);

  const handleUbahDariDetail = useCallback((produk: Produk) => {
    setProdukDetail(null);
    setProdukDiedit(produk);
  }, []);

  const handleToggleFormTambah = useCallback(() => {
    setFormTambahTerbuka((terbuka) => !terbuka);
  }, []);

  const handleBukaFormTambah = useCallback(() => {
    setFormTambahTerbuka(true);
  }, []);

  const jumlahPerKategori = useMemo(() => {
    const peta: Record<string, number> = {};

    statistik?.perKategori.forEach((item) => {
      peta[item.kategori] = item.jumlahProduk;
    });

    return peta;
  }, [statistik]);

  const totalProduk = statistik?.totalProduk ?? produkList.length;
  const memuatAwal = memuat && !siap;

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 selection:bg-emerald-200 selection:text-emerald-950">
      <a
        href="#katalog"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded focus:bg-white focus:px-4 focus:text-sm focus:font-semibold focus:text-emerald-800 focus:outline-2 focus:outline-emerald-800"
      >
        Lewati ke daftar produk
      </a>

      <Header jumlahProduk={totalProduk} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {pesanError && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center gap-3 rounded-md border border-orange-200 bg-orange-50 px-4 py-3"
          >
            <p className="min-w-0 flex-1 break-words text-sm text-orange-900">
              {pesanError}
            </p>
            <button
              type="button"
              onClick={handleCobaLagi}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded border border-orange-700 px-3 text-sm font-semibold text-orange-700 transition-colors duration-150 hover:bg-orange-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
            >
              Coba lagi
            </button>
          </div>
        )}

        {memuatAwal ? (
          <MemuatKatalog />
        ) : (
          <>
            <RingkasanProduk produkList={produkList} statistik={statistik} />

            <section
              id="katalog"
              aria-labelledby="judul-daftar-produk"
              className="mb-8"
            >
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2
                    id="judul-daftar-produk"
                    className="text-lg font-semibold tracking-tight text-stone-900"
                  >
                    Daftar Produk
                  </h2>
                  <p className="mt-0.5 text-sm text-stone-600">
                    Cari, filter, dan kelola produk dalam katalog.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleFormTambah}
                  aria-expanded={formTambahTerbuka}
                  aria-controls="form-tambah-produk"
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded bg-emerald-800 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  {!formTambahTerbuka && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      className="h-4 w-4"
                    >
                      <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                    </svg>
                  )}
                  {formTambahTerbuka ? "Tutup Form" : "Tambah Produk"}
                </button>
              </div>

              <ToolbarKatalog
                kataKunci={kataKunci}
                onUbahKataKunci={setKataKunci}
                kategoriAktif={kategoriAktif}
                onPilihKategori={handlePilihKategori}
                urutan={urutan}
                onUbahUrutan={setUrutan}
                jumlahPerKategori={jumlahPerKategori}
                totalProduk={statistik ? statistik.totalProduk : null}
              />

              <div
                id="form-tambah-produk"
                hidden={!formTambahTerbuka}
                className={formTambahTerbuka ? "mb-4 scroll-mt-4" : undefined}
              >
                {formTambahTerbuka && (
                  <FormTambahProduk
                    onTambahProduk={handleTambahProduk}
                    sedangMenyimpan={menyimpan}
                  />
                )}
              </div>

              <DaftarProduk
                key={`${kategoriAktif ?? "semua"}|${urutan}|${kataKunci}`}
                produkList={produkList}
                memuat={memuat}
                kategoriAktif={kategoriAktif}
                kataKunci={kataKunci}
                urutan={urutan}
                onUbah={handlePilihUbah}
                onHapus={handleHapusProduk}
                onDetail={handleLihatDetail}
                onResetFilter={handleResetFilter}
                onTambah={handleBukaFormTambah}
              />
            </section>
          </>
        )}
      </main>

      {produkDetail && (
        <Suspense fallback={null}>
          <DetailProduk
            produkAwal={produkDetail}
            onTutup={handleTutupDetail}
            onUbah={handleUbahDariDetail}
          />
        </Suspense>
      )}

      {produkDiedit && (
        <Suspense fallback={null}>
          <FormUbahProduk
            produk={produkDiedit}
            sedangMenyimpan={menyimpanEdit}
            onSimpan={handleUbahProduk}
            onBatal={handleBatalUbah}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;

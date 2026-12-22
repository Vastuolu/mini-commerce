interface HeaderProps {
  jumlahProduk: number;
}

function Header({ jumlahProduk }: HeaderProps) {
  return (
    <header className="bg-emerald-800 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-5 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight">Mini Commerce</h1>
          <p className="text-sm text-emerald-200">Katalog Produk Elektronik</p>
        </div>
        {jumlahProduk > 0 && (
          <p className="ml-auto rounded-full bg-emerald-900/70 px-3 py-1 text-sm font-medium text-emerald-50 tabular-nums">
            {jumlahProduk} produk tersedia
          </p>
        )}
      </div>
    </header>
  );
}

export default Header;

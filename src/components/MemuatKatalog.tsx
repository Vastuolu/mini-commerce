function MemuatKatalog() {
  return (
    <div role="status" aria-live="polite">
      <p className="mb-4 text-sm text-stone-600">Memuat produk...</p>

      <div aria-hidden="true">
        <div className="mb-8 overflow-hidden rounded-md border border-stone-200 bg-white">
          <div className="border-b border-stone-200 px-5 py-4">
            <div className="h-5 w-44 rounded bg-stone-200 motion-safe:animate-pulse" />
          </div>
          <div className="grid grid-cols-1 gap-px bg-stone-200 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, indeks) => (
              <div key={indeks} className="bg-white px-5 py-4">
                <div className="mb-2 h-3 w-24 rounded bg-stone-200 motion-safe:animate-pulse" />
                <div className="h-6 w-32 rounded bg-stone-200 motion-safe:animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4 rounded-md border border-stone-200 bg-white p-4">
          <div className="h-11 w-full max-w-sm rounded bg-stone-200 motion-safe:animate-pulse" />
          <div className="mt-3 flex flex-wrap gap-2 border-t border-stone-200 pt-3">
            {Array.from({ length: 4 }).map((_, indeks) => (
              <div
                key={indeks}
                className="h-11 w-24 rounded bg-stone-200 motion-safe:animate-pulse"
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, indeks) => (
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
    </div>
  );
}

export default MemuatKatalog;

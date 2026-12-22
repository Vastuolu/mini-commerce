const formatterTanggal = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

export function formatTanggal(iso?: string): string {
  if (!iso) {
    return "Tidak tersedia";
  }

  const tanggal = new Date(iso);

  if (Number.isNaN(tanggal.getTime())) {
    return "Tidak tersedia";
  }

  return formatterTanggal.format(tanggal);
}

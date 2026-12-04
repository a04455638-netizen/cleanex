export function formatUzs(amount: number): string {
  const formatted = new Intl.NumberFormat("en-US")
    .format(Math.round(amount))
    .replace(/,/g, " ");
  return `${formatted} so'm`;
}

export function formatTashkentDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    // Deterministic DD.MM.YYYY in Asia/Tashkent (UTC+5) across server and client
    const utc5 = new Date(d.getTime() + 5 * 60 * 60 * 1000);
    const dd = String(utc5.getUTCDate()).padStart(2, "0");
    const mm = String(utc5.getUTCMonth() + 1).padStart(2, "0");
    const yyyy = utc5.getUTCFullYear();
    return `${dd}.${mm}.${yyyy}`;
  } catch {
    return iso;
  }
}

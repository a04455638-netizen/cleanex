export function formatUzs(amount: number): string {
  const formatted = new Intl.NumberFormat("en-US")
    .format(Math.round(amount))
    .replace(/,/g, " ");
  return `${formatted} so'm`;
}

export function formatTashkentDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("uz-UZ", {
      timeZone: "Asia/Tashkent",
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

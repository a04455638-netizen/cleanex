export function formatUzs(amount: number): string {
  return `${new Intl.NumberFormat("uz-UZ").format(Math.round(amount))} so'm`;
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

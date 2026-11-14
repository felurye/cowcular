/**
 * Converte uma string de data (YYYY-MM-DD, com ou sem sufixo de hora) em um Date
 * local, sem passar pela interpretação UTC do construtor nativo. Datas "date-only"
 * não representam um instante, então não devem sofrer conversão de timezone.
 */
export function parseLocalDate(d: string): Date {
  const [year, month, day] = d.split("T")[0].split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function fmtDate(d: string | null): string {
  if (!d) return "-";
  return parseLocalDate(d).toLocaleDateString("pt-BR");
}

export function fmtDateShort(d: string | null): string {
  if (!d) return "";
  return parseLocalDate(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

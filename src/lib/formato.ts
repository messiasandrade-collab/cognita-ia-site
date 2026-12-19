// Formatação usada tanto no servidor quanto no cliente.
export function dataCurta(iso: string | null) {
  if (!iso) return ""
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Manaus",
  }).format(new Date(iso))
}

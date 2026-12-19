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

/** Data sem hora (ex.: "2026-12-12" de um evento): formata sem converter fuso, senão vira o dia anterior em Manaus. */
export function diaCurto(dia: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${dia}T00:00:00Z`),
  )
}

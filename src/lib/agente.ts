// Família do navegador e do sistema a partir do user-agent (estatísticas do site).

/** Só a família (Chrome, Firefox...): o user-agent completo nunca sai daqui. A ordem importa (Edge e Opera dizem "Chrome"). */
export function navegadorDe(ua: string) {
  if (/Edg\//.test(ua)) return "Edge"
  if (/OPR\/|Opera/.test(ua)) return "Opera"
  if (/SamsungBrowser/.test(ua)) return "Samsung Internet"
  if (/Firefox\/|FxiOS/.test(ua)) return "Firefox"
  if (/Chrome\/|CriOS/.test(ua)) return "Chrome"
  if (/Safari\//.test(ua)) return "Safari"
  return "Outro"
}

export function sistemaDe(ua: string) {
  if (/Android/.test(ua)) return "Android"
  if (/iPhone|iPad|iPod/.test(ua)) return "iOS"
  if (/CrOS/.test(ua)) return "ChromeOS"
  if (/Windows/.test(ua)) return "Windows"
  if (/Mac OS X|Macintosh/.test(ua)) return "macOS"
  if (/Linux/.test(ua)) return "Linux"
  return "Outro"
}

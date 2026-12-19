import padrao from "@/content/pagina-inicial.json"

// Textos editáveis da página inicial. O padrão mora no JSON; o painel (ou o MCP) grava só o que mudou.
export const CHAVES = Object.keys(padrao) as (keyof typeof padrao)[]
export type ChaveTexto = (typeof CHAVES)[number]
export type Textos = Record<ChaveTexto, string>

/** Limites iguais aos da API (ChaveTexto.java), para o painel avisar antes de enviar. */
export const LIMITES: Record<ChaveTexto, number> = {
  "hero.titulo": 120,
  "hero.frase": 80,
  "hero.destinos": 200,
  "hero.descricao": 400,
  "chamada.titulo": 120,
  "chamada.texto": 300,
}

export const textosPadrao: Textos = padrao

/** Junta o padrão com o que veio da API; texto vazio ou ausente usa o padrão. */
export function comPadrao(personalizados: Record<string, string> = {}): Textos {
  const textos = { ...textosPadrao }
  for (const chave of CHAVES) {
    const valor = personalizados[chave]?.trim()
    if (valor) textos[chave] = valor
  }
  return textos
}

/** "projetos., startups." → ["projetos.", "startups."] */
export function destinos(textos: Textos) {
  return textos["hero.destinos"]
    .split(",")
    .map((d) => d.trim())
    .filter(Boolean)
}

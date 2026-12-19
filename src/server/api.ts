import "server-only"
import { z } from "zod"
import { config } from "@/server/config"
import { problema } from "@/server/esquemas"

/** Erro vindo da API, com o código e a mensagem em português que ela já devolve. */
export class ErroApi extends Error {
  constructor(
    public readonly status: number,
    mensagem: string,
    public readonly codigo?: string,
    public readonly campos?: Record<string, string>,
  ) {
    super(mensagem)
    this.name = "ErroApi"
  }
}

/** Sem resposta em 10 s, a página mostra um aviso em vez de ficar carregando para sempre. */
const TEMPO_LIMITE_MS = 10_000

type Opcoes<T extends z.ZodType> = {
  metodo?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  /** Objeto vira JSON; FormData vai como multipart (upload de imagem). */
  corpo?: unknown
  token?: string
  /** Esquema da resposta. Sem esquema, a resposta é ignorada (ex.: 204). */
  esquema?: T
  /** Dados públicos: guardados em cache por N segundos e invalidados pelas tags ao publicar. */
  cache?: { segundos: number; tags: string[] }
}

/**
 * Cliente único da API do back-office. Só roda no servidor (server-only): o token nunca vai para o navegador.
 * Requisições com token não usam cache; dados públicos usam o cache do Next com tags.
 */
export async function chamarApi<T extends z.ZodType = z.ZodUndefined>(
  caminho: string,
  opcoes: Opcoes<T> = {},
): Promise<z.infer<T>> {
  if (!config.apiUrl) throw new ErroApi(503, "O servidor de conteúdo não está configurado.", "site.api-nao-configurada")

  const { metodo = "GET", corpo, token, esquema, cache } = opcoes
  const multipart = corpo instanceof FormData
  let resposta: Response
  try {
    resposta = await fetch(`${config.apiUrl}${caminho}`, {
      method: metodo,
      headers: {
        Accept: "application/json",
        ...(corpo !== undefined && !multipart ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: corpo === undefined ? undefined : multipart ? corpo : JSON.stringify(corpo),
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
      ...(cache && !token ? { next: { revalidate: cache.segundos, tags: cache.tags } } : { cache: "no-store" }),
    })
  } catch (e) {
    const demorou = e instanceof DOMException && e.name === "TimeoutError"
    // O detalhe técnico (endereço, causa) fica no log do servidor; a pessoa vê só o que pode fazer.
    console.error(`[api] ${metodo} ${caminho} falhou:`, demorou ? "tempo esgotado" : e)
    throw demorou
      ? new ErroApi(504, "O servidor demorou demais para responder. Tente de novo.", "site.api-lenta")
      : new ErroApi(
          503,
          "O servidor de conteúdo está fora do ar agora. Tente de novo em alguns instantes.",
          "site.api-indisponivel",
        )
  }

  const dados = lerJson(await resposta.text())

  if (!resposta.ok) {
    const p = problema.safeParse(dados)
    if (!p.success) console.error(`[api] ${metodo} ${caminho} respondeu ${resposta.status} sem problem+json`)
    throw new ErroApi(
      resposta.status,
      p.success && p.data.detail ? p.data.detail : "Não foi possível concluir. Tente de novo.",
      p.success ? p.data.codigo : undefined,
      p.success ? p.data.campos : undefined,
    )
  }
  if (!esquema) return undefined as z.infer<T>
  const lido = esquema.safeParse(dados)
  if (!lido.success) {
    console.error(`[api] ${metodo} ${caminho}: resposta fora do contrato`, z.prettifyError(lido.error))
    throw new ErroApi(502, "O servidor respondeu num formato inesperado. Avise a equipe técnica.", "site.api-contrato")
  }
  return lido.data
}

function lerJson(texto: string): unknown {
  if (!texto) return undefined
  try {
    return JSON.parse(texto)
  } catch {
    return undefined
  }
}

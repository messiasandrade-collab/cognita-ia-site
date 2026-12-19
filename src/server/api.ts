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

type Opcoes<T extends z.ZodType> = {
  metodo?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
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
  let resposta: Response
  try {
    resposta = await fetch(`${config.apiUrl}${caminho}`, {
      method: metodo,
      headers: {
        Accept: "application/json",
        ...(corpo !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
      ...(cache && !token ? { next: { revalidate: cache.segundos, tags: cache.tags } } : { cache: "no-store" }),
    })
  } catch {
    throw new ErroApi(
      503,
      "Não foi possível falar com o servidor. Tente de novo em instantes.",
      "site.api-indisponivel",
    )
  }

  const texto = await resposta.text()
  const dados: unknown = texto ? JSON.parse(texto) : undefined

  if (!resposta.ok) {
    const p = problema.safeParse(dados)
    throw new ErroApi(
      resposta.status,
      p.success && p.data.detail ? p.data.detail : "Não foi possível concluir. Tente de novo.",
      p.success ? p.data.codigo : undefined,
      p.success ? p.data.campos : undefined,
    )
  }
  return (esquema ? esquema.parse(dados) : undefined) as z.infer<T>
}

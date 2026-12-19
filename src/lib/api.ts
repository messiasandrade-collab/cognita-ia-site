// Cliente da API do back-office (repositório cognita-labs-api).
// O site é estático: tudo aqui roda no navegador. Sem NEXT_PUBLIC_API_URL, as seções dinâmicas ficam escondidas.

export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "")
export const apiConfigurada = API_URL !== ""

export type Papel = "ADMIN" | "EDITOR"
export type StatusPost = "RASCUNHO" | "PUBLICADO"

export type Usuario = { id: string; nome: string; email: string; papel: Papel; ativo: boolean }
export type Sessao = { token: string; expiraEm: string; usuario: Usuario }

export type Post = {
  id: string
  titulo: string
  slug: string
  resumo: string | null
  corpo: string | null
  capaUrl: string | null
  tags: string[]
  status: StatusPost
  autorId: string
  criadoEm: string
  atualizadoEm: string
  publicadoEm: string | null
}

export type Pagina<T> = { itens: T[]; pagina: number; tamanho: number; total: number }

export type Publicacao = {
  id: string
  doi: string
  url: string
  titulo: string
  autores: string[]
  veiculo: string | null
  ano: number | null
  resumo: string | null
  criadoEm: string
}

export type MetadadosDoi = {
  titulo: string | null
  autores: string[] | null
  veiculo: string | null
  ano: number | null
  resumo: string | null
}

export class ErroApi extends Error {
  constructor(
    public status: number,
    mensagem: string
  ) {
    super(mensagem)
  }
}

const CHAVE_SESSAO = "cognita-sessao"

// sessionStorage: o login some ao fechar a aba (ADR 0005 da API).
export function sessaoSalva(): Sessao | null {
  if (typeof window === "undefined") return null
  try {
    const s = JSON.parse(sessionStorage.getItem(CHAVE_SESSAO) ?? "null") as Sessao | null
    if (!s || new Date(s.expiraEm) <= new Date()) return null
    return s
  } catch {
    return null
  }
}

export function salvarSessao(s: Sessao | null) {
  if (s) sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(s))
  else sessionStorage.removeItem(CHAVE_SESSAO)
}

export async function chamar<T>(caminho: string, opcoes: RequestInit & { token?: string } = {}): Promise<T> {
  const { token, headers, ...resto } = opcoes
  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...resto,
    headers: {
      ...(resto.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  })
  if (resposta.status === 204) return undefined as T
  const texto = await resposta.text()
  const dados = texto ? JSON.parse(texto) : undefined
  if (!resposta.ok) {
    const mensagem =
      dados?.detail ??
      (resposta.status === 401 ? "Sua sessão expirou. Entre de novo." : "Não foi possível concluir. Tente de novo.")
    throw new ErroApi(resposta.status, mensagem)
  }
  return dados as T
}

export const publico = {
  posts: (pagina = 0, tamanho = 12) => chamar<Pagina<Post>>(`/api/public/posts?pagina=${pagina}&tamanho=${tamanho}`),
  post: (slug: string) => chamar<Post>(`/api/public/posts/${encodeURIComponent(slug)}`),
  publicacoes: () => chamar<Publicacao[]>("/api/public/publicacoes"),
}

export function dataCurta(iso: string | null) {
  if (!iso) return ""
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(iso))
}

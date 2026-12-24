import { z } from "zod"

// Contrato da API do back-office. Toda resposta passa por aqui antes de chegar às páginas:
// se a API mudar, o erro aparece na fronteira, não no meio de um componente.

export const papel = z.enum(["ADMIN", "EDITOR"])
export const statusPost = z.enum(["RASCUNHO", "PUBLICADO"])

// Usuário tem id sequencial (número); posts, publicações e eventos usam UUID v7 (texto).
export const usuario = z.object({
  id: z.number(),
  nome: z.string(),
  email: z.string(),
  papel,
  ativo: z.boolean(),
  fotoUrl: z.string().nullable().optional(),
})

export const sessao = z.object({ token: z.string(), expiraEm: z.string(), usuario })

export const post = z.object({
  id: z.string(),
  titulo: z.string(),
  slug: z.string(),
  resumo: z.string().nullable(),
  corpo: z.string().nullable(),
  capaUrl: z.string().nullable(),
  tags: z.array(z.string()),
  status: statusPost,
  autorId: z.number(),
  criadoEm: z.string(),
  atualizadoEm: z.string(),
  publicadoEm: z.string().nullable(),
})

export const pagina = <T extends z.ZodType>(item: T) =>
  z.object({ itens: z.array(item), pagina: z.number(), tamanho: z.number(), total: z.number() })

export const publicacao = z.object({
  id: z.string(),
  doi: z.string(),
  url: z.string(),
  titulo: z.string(),
  autores: z.array(z.string()),
  veiculo: z.string().nullable(),
  ano: z.number().nullable(),
  resumo: z.string().nullable(),
  criadoEm: z.string(),
})

export const metadadosDoi = z.object({
  titulo: z.string().nullable(),
  autores: z.array(z.string()).nullable(),
  veiculo: z.string().nullable(),
  ano: z.number().nullable(),
  resumo: z.string().nullable(),
})

export const evento = z.object({
  id: z.string(),
  titulo: z.string(),
  data: z.string(),
  local: z.string().nullable(),
  fotoUrl: z.string().nullable(),
  fotoAlt: z.string().nullable(),
  projetoSlug: z.string().nullable(),
  publicado: z.boolean(),
  registradoPor: z.number(),
})

/** Textos personalizados da página inicial (chave → texto). Chave ausente = texto padrão do site. */
export const textosPagina = z.object({ textos: z.record(z.string(), z.string()) })

export const statusEnvio = z.enum(["NOVO", "EM_ANALISE", "APROVADO", "ARQUIVADO"])

/** Ideia, projeto ou parceria enviada pelo formulário do site (curadoria no painel). */
export const envio = z.object({
  id: z.string(),
  tipo: z.enum(["IDEIA", "PROJETO", "PARCERIA"]),
  nome: z.string(),
  email: z.string(),
  vinculo: z.string().nullable(),
  titulo: z.string(),
  descricao: z.string(),
  estagio: z.string().nullable(),
  link: z.string().nullable(),
  status: statusEnvio,
  nota: z.string().nullable(),
  avaliadoPor: z.number().nullable(),
  recebidoEm: z.string(),
  atualizadoEm: z.string(),
})

const contagem = z.object({ nome: z.string(), total: z.number() })

/** Estatísticas de acesso (só de quem aceitou no aviso de privacidade). */
export const resumoMetricas = z.object({
  dias: z.number(),
  visitas: z.number(),
  visitantes: z.number(),
  voltaram: z.number(),
  aceitaram: z.number(),
  recusaram: z.number(),
  porDia: z.array(z.object({ dia: z.string(), visitas: z.number(), visitantes: z.number() })),
  paginas: z.array(contagem),
  origens: z.array(contagem),
  dispositivos: z.array(contagem),
  navegadores: z.array(contagem),
  sistemas: z.array(contagem),
})

export const statusProjeto = z.enum(["EM_DESENVOLVIMENTO", "COMUNIDADE_ATIVA", "CONCLUIDO"])

/** Projeto da vitrine cadastrado pelo painel. */
export const projeto = z.object({
  id: z.string(),
  slug: z.string(),
  nome: z.string(),
  subtitulo: z.string().nullable(),
  resumo: z.string().nullable(),
  status: statusProjeto,
  area: z.string().nullable(),
  destaque: z.string().nullable(),
  tags: z.array(z.string()),
  cor: z.enum(["musgo", "igarape", "tucuma"]),
  imagemUrl: z.string().nullable(),
  imagemAlt: z.string().nullable(),
  sobre: z.array(z.string()),
  frentes: z.array(z.object({ titulo: z.string(), texto: z.string().nullable() })),
  links: z.array(z.object({ rotulo: z.string(), href: z.string() })),
  publicado: z.boolean(),
  registradoPor: z.number(),
  atualizadoEm: z.string(),
})

export const imagemEnviada = z.object({ url: z.string() })

/** Erro no formato problem+json (RFC 9457) devolvido pela API. */
export const problema = z.object({
  status: z.number(),
  detail: z.string().optional(),
  codigo: z.string().optional(),
  campos: z.record(z.string(), z.string()).optional(),
})

export type Usuario = z.infer<typeof usuario>
export type Papel = z.infer<typeof papel>
export type Post = z.infer<typeof post>
export type Publicacao = z.infer<typeof publicacao>
export type MetadadosDoi = z.infer<typeof metadadosDoi>
export type Pagina<T> = { itens: T[]; pagina: number; tamanho: number; total: number }
export type Evento = z.infer<typeof evento>
export type Envio = z.infer<typeof envio>
export type StatusEnvio = z.infer<typeof statusEnvio>
export type ResumoMetricas = z.infer<typeof resumoMetricas>
export type ProjetoApi = z.infer<typeof projeto>
export type StatusProjetoApi = z.infer<typeof statusProjeto>

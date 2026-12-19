import { z } from "zod"

// Contrato da API do back-office. Toda resposta passa por aqui antes de chegar às páginas:
// se a API mudar, o erro aparece na fronteira, não no meio de um componente.

export const papel = z.enum(["ADMIN", "EDITOR"])
export const statusPost = z.enum(["RASCUNHO", "PUBLICADO"])

export const usuario = z.object({
  id: z.string(),
  nome: z.string(),
  email: z.string(),
  papel,
  ativo: z.boolean(),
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
  autorId: z.string(),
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

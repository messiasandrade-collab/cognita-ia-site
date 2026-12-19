import "server-only"
import { chamarApi, ErroApi } from "@/server/api"
import { apiConfigurada } from "@/server/config"
import { pagina, post, publicacao, type Pagina, type Post, type Publicacao } from "@/server/esquemas"
import { z } from "zod"

// Dados públicos do site (sem login). Ficam em cache e são invalidados pelas actions do painel ao publicar.
export const TAGS = { posts: "posts", publicacoes: "publicacoes" } as const
const CACHE_SEGUNDOS = 300

export async function novidades(numero = 0, tamanho = 12): Promise<Pagina<Post> | null> {
  if (!apiConfigurada()) return null
  return chamarApi(`/api/public/posts?pagina=${numero}&tamanho=${tamanho}`, {
    esquema: pagina(post),
    cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.posts] },
  })
}

export async function novidade(slug: string): Promise<Post | null> {
  if (!apiConfigurada()) return null
  try {
    return await chamarApi(`/api/public/posts/${encodeURIComponent(slug)}`, {
      esquema: post,
      cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.posts] },
    })
  } catch (e) {
    if (e instanceof ErroApi && e.status === 404) return null
    throw e
  }
}

export async function publicacoes(): Promise<Publicacao[] | null> {
  if (!apiConfigurada()) return null
  return chamarApi("/api/public/publicacoes", {
    esquema: z.array(publicacao),
    cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.publicacoes] },
  })
}

import "server-only"
import { connection } from "next/server"
import { chamarApi, ErroApi } from "@/server/api"
import { apiConfigurada } from "@/server/config"
import {
  evento,
  pagina,
  post,
  publicacao,
  textosPagina,
  type Pagina,
  type Post,
  type Publicacao,
} from "@/server/esquemas"
import { eventos as eventosDoJson, type Evento as EventoSite } from "@/content/site"
import { comPadrao, textosPadrao, type Textos } from "@/lib/pagina-inicial"
import { diaCurto } from "@/lib/formato"
import { z } from "zod"

// Dados públicos do site (sem login). Ficam em cache e são invalidados pelas actions do painel ao publicar.
// Cada função chama connection(): a página é montada na visita, não no build. O build (Docker) roda sem
// acesso à API; sem isso a página nasceria vazia e ficaria congelada assim até o próximo deploy.
export const TAGS = {
  posts: "posts",
  publicacoes: "publicacoes",
  eventos: "eventos",
  paginaInicial: "pagina-inicial",
} as const
const CACHE_SEGUNDOS = 300

export async function novidades(numero = 0, tamanho = 12): Promise<Pagina<Post> | null> {
  await connection()
  if (!apiConfigurada()) return null
  return chamarApi(`/api/public/posts?pagina=${numero}&tamanho=${tamanho}`, {
    esquema: pagina(post),
    cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.posts] },
  })
}

export async function novidade(slug: string): Promise<Post | null> {
  await connection()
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
  await connection()
  if (!apiConfigurada()) return null
  return chamarApi("/api/public/publicacoes", {
    esquema: z.array(publicacao),
    cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.publicacoes] },
  })
}

/**
 * Eventos da galeria. Vêm da API (só os publicados e com foto); se a API estiver fora do ar
 * ou ainda não tiver nenhum, a galeria usa o JSON do repositório e nunca fica vazia.
 */
export async function eventosDoSite(): Promise<EventoSite[]> {
  await connection()
  if (!apiConfigurada()) return eventosDoJson
  try {
    const lista = await chamarApi("/api/public/eventos", {
      esquema: z.array(evento),
      cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.eventos] },
    })
    const comFoto = lista
      .filter((e) => e.fotoUrl && e.fotoAlt)
      .map((e) => ({
        titulo: e.titulo,
        quando: diaCurto(e.data),
        onde: e.local ?? "",
        foto: { src: e.fotoUrl!, alt: e.fotoAlt! },
        projeto: e.projetoSlug ?? undefined,
      }))
    return comFoto.length > 0 ? comFoto : eventosDoJson
  } catch {
    return eventosDoJson
  }
}

/** Textos da página inicial: padrão do JSON + o que o admin personalizou. */
export async function textosDaPagina(): Promise<Textos> {
  await connection()
  if (!apiConfigurada()) return textosPadrao
  try {
    const { textos } = await chamarApi("/api/public/pagina-inicial", {
      esquema: textosPagina,
      cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.paginaInicial] },
    })
    return comPadrao(textos)
  } catch {
    return textosPadrao
  }
}

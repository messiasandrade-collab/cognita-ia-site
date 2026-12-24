import "server-only"
import { cache } from "react"
import { connection } from "next/server"
import { chamarApi, ErroApi } from "@/server/api"
import { apiConfigurada } from "@/server/config"
import {
  evento,
  pagina,
  post,
  projeto,
  publicacao,
  textosPagina,
  type Pagina,
  type Post,
  type ProjetoApi,
  type Publicacao,
} from "@/server/esquemas"
import {
  eventos as eventosDoJson,
  projetos as projetosDoJson,
  type Evento as EventoSite,
  type Projeto as ProjetoSite,
} from "@/content/site"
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
  projetos: "projetos",
} as const
const CACHE_SEGUNDOS = 300

export const novidades = cache(async (numero = 0, tamanho = 12): Promise<Pagina<Post> | null> => {
  await connection()
  if (!apiConfigurada()) return null
  return chamarApi(`/api/public/posts?pagina=${numero}&tamanho=${tamanho}`, {
    esquema: pagina(post),
    cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.posts] },
  })
})

export const novidade = cache(async (slug: string): Promise<Post | null> => {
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
})

export const publicacoes = cache(async (): Promise<Publicacao[] | null> => {
  await connection()
  if (!apiConfigurada()) return null
  return chamarApi("/api/public/publicacoes", {
    esquema: z.array(publicacao),
    cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.publicacoes] },
  })
})

/**
 * Eventos da galeria. Vêm da API (só os publicados e com foto); se a API estiver fora do ar
 * ou ainda não tiver nenhum, a galeria usa o JSON do repositório e nunca fica vazia.
 */
export const eventosDoSite = cache(async (): Promise<EventoSite[]> => {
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
})

/** Textos da página inicial: padrão do JSON + o que o admin personalizou. */
export const textosDaPagina = cache(async (): Promise<Textos> => {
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
})

const statusDoSite = {
  EM_DESENVOLVIMENTO: "em-desenvolvimento",
  COMUNIDADE_ATIVA: "comunidade-ativa",
  CONCLUIDO: "concluido",
} as const

/** Projeto da API no formato que as páginas já usam (o mesmo dos projetos do JSON). */
export function paraProjetoDoSite(p: ProjetoApi): ProjetoSite {
  return {
    slug: p.slug,
    nome: p.nome,
    subtitulo: p.subtitulo ?? "",
    resumo: p.resumo ?? "",
    status: statusDoSite[p.status],
    area: p.area ?? "",
    destaque: p.destaque ?? undefined,
    tags: p.tags,
    cor: p.cor,
    imagem: { src: p.imagemUrl ?? "/img/floresta.svg", alt: p.imagemAlt ?? "" },
    sobre: p.sobre,
    frentes: p.frentes.map((f) => ({ titulo: f.titulo, texto: f.texto ?? "" })),
    links: p.links,
  }
}

/**
 * Vitrine: projetos do JSON + publicados no painel. Mesmo endereço nos dois, vale o do painel
 * (assim um projeto antigo pode ser migrado para o painel sem mudar o link). Sem API, só o JSON.
 */
export const projetosDoSite = cache(async (): Promise<ProjetoSite[]> => {
  await connection()
  if (!apiConfigurada()) return projetosDoJson
  try {
    const daApi = (
      await chamarApi("/api/public/projetos", {
        esquema: z.array(projeto),
        cache: { segundos: CACHE_SEGUNDOS, tags: [TAGS.projetos] },
      })
    ).map(paraProjetoDoSite)
    const slugs = new Set(daApi.map((p) => p.slug))
    return [...projetosDoJson.filter((p) => !slugs.has(p.slug)), ...daApi]
  } catch {
    return projetosDoJson
  }
})

export const projetoDoSite = cache(async (slug: string): Promise<ProjetoSite | null> => {
  return (await projetosDoSite()).find((p) => p.slug === slug) ?? null
})

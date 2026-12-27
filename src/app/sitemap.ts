import type { MetadataRoute } from "next"
import { projetos as projetosDoJson, site } from "@/content/site"
import { novidades, projetosDoSite } from "@/server/conteudo"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projetos, posts] = await Promise.all([
    projetosDoSite().catch(() => projetosDoJson),
    novidades(0, 50).catch(() => null),
  ])
  const agora = new Date()

  const fixas: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: agora, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/novidades/`, lastModified: agora, changeFrequency: "daily", priority: 0.8 },
    { url: `${site.url}/publicacoes/`, lastModified: agora, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/enviar/`, lastModified: agora, changeFrequency: "monthly", priority: 0.7 },
  ]

  const paginasProjetos: MetadataRoute.Sitemap = projetos.map((p) => ({
    url: `${site.url}/projetos/${p.slug}/`,
    lastModified: agora,
    changeFrequency: "monthly",
    priority: 0.9,
  }))

  const paginasPosts: MetadataRoute.Sitemap = (posts?.itens ?? []).map((p) => ({
    url: `${site.url}/novidades/${p.slug}/`,
    lastModified: new Date(p.atualizadoEm ?? p.publicadoEm ?? agora),
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  return [...fixas, ...paginasProjetos, ...paginasPosts]
}

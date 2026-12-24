import type { MetadataRoute } from "next"
import { site } from "@/content/site"
import { projetosDoSite } from "@/server/conteudo"

export const dynamic = "force-static"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projetos = await projetosDoSite()
  return ["", "/novidades", "/publicacoes", "/enviar", "/marca", ...projetos.map((p) => `/projetos/${p.slug}`)].map(
    (path) => ({
      url: `${site.url}${path}/`,
      lastModified: new Date(),
    }),
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PaginaProjeto } from "@/components/pagina-projeto"
import { JsonLd, jsonLdBreadcrumbs, jsonLdProjeto } from "@/lib/seo"
import { eventosDoSite, projetoDoSite } from "@/server/conteudo"

// Projetos do JSON e do painel: a página é montada na visita (projetos novos aparecem sem novo deploy).
export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const projeto = await projetoDoSite(slug)
  if (!projeto) return { robots: { index: false, follow: false } }
  const caminho = `/projetos/${projeto.slug}/`
  const imagem = projeto.capa ?? projeto.imagem.src
  return {
    title: projeto.nome,
    description: projeto.resumo,
    alternates: { canonical: caminho },
    openGraph: {
      url: caminho,
      title: `${projeto.nome} | Cognita Labs`,
      description: projeto.resumo,
      images: [{ url: imagem, alt: projeto.imagem.alt || projeto.nome }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${projeto.nome} | Cognita Labs`,
      description: projeto.resumo,
      images: [imagem],
    },
  }
}

export default async function Page({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params
  const [projeto, eventos] = await Promise.all([projetoDoSite(slug), eventosDoSite()])
  if (!projeto) notFound()
  return (
    <>
      <JsonLd
        dados={[
          jsonLdProjeto(projeto),
          jsonLdBreadcrumbs([
            { nome: "Início", caminho: "/" },
            { nome: "Projetos", caminho: "/#projetos" },
            { nome: projeto.nome, caminho: `/projetos/${projeto.slug}/` },
          ]),
        ]}
      />
      <PaginaProjeto projeto={projeto} fotos={eventos.filter((e) => e.projeto === projeto.slug)} />
    </>
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PaginaProjeto } from "@/components/pagina-projeto"
import { eventosDoSite, projetoDoSite } from "@/server/conteudo"

// Projetos do JSON e do painel: a página é montada na visita (projetos novos aparecem sem novo deploy).
export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const projeto = await projetoDoSite(slug)
  if (!projeto) return {}
  return {
    title: projeto.nome,
    description: projeto.resumo,
    openGraph: { images: [{ url: projeto.imagem.src, alt: projeto.imagem.alt }] },
  }
}

export default async function Page({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params
  const [projeto, eventos] = await Promise.all([projetoDoSite(slug), eventosDoSite()])
  if (!projeto) notFound()
  return <PaginaProjeto projeto={projeto} fotos={eventos.filter((e) => e.projeto === projeto.slug)} />
}

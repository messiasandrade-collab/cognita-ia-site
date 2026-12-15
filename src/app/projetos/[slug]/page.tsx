import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PaginaProjeto } from "@/components/pagina-projeto"
import { projetos } from "@/content/site"

export const dynamicParams = false

export function generateStaticParams() {
  return projetos.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const projeto = projetos.find((p) => p.slug === slug)
  if (!projeto) return {}
  return {
    title: projeto.nome,
    description: projeto.resumo,
    openGraph: { images: [{ url: projeto.imagem.src, alt: projeto.imagem.alt }] },
  }
}

export default async function Page({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params
  const projeto = projetos.find((p) => p.slug === slug)
  if (!projeto) notFound()
  return <PaginaProjeto projeto={projeto} />
}

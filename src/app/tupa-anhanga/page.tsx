import type { Metadata } from "next"
import { PaginaProjeto } from "@/components/pagina-projeto"
import { projetos } from "@/content/site"

// Endereço antigo (/tupa-anhanga.html), mantido para links já divulgados.
const projeto = projetos.find((p) => p.slug === "tupa-anhanga")!

export const metadata: Metadata = {
  title: projeto.nome,
  description: projeto.resumo,
  alternates: { canonical: "/projetos/tupa-anhanga" },
}

export default function TupaAnhanga() {
  return <PaginaProjeto projeto={projeto} />
}

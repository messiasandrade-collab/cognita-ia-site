import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ListaPublicacoes } from "@/components/conteudo/lista-publicacoes"

export const metadata: Metadata = {
  title: "Publicações",
  description: "Artigos científicos do Cognita Labs, com link para o DOI.",
}

export default function Publicacoes() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10">
        <h1 className="text-5xl font-semibold md:text-7xl">Publicações</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">Artigos do laboratório, com acesso pelo DOI.</p>
        <div className="mt-14">
          <ListaPublicacoes />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ListaNovidades } from "@/components/conteudo/lista-novidades"

export const metadata: Metadata = {
  title: "Novidades",
  description: "O que o Cognita Labs está fazendo: eventos, conquistas e chamadas para equipes.",
}

export default function Novidades() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10">
        <h1 className="text-5xl font-semibold md:text-7xl">Novidades</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Eventos, conquistas e chamadas para quem quer construir junto.
        </p>
        <div className="mt-14">
          <ListaNovidades />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
}

// Vira o 404.html do export estático; o Nginx (e o GitHub Pages) servem esta página para endereços que não existem.
export default function NaoEncontrada() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[70svh] max-w-3xl flex-col justify-center px-6 pt-32 pb-24 md:px-10">
        <p className="font-mono text-sm text-muted-foreground">404</p>
        <h1 className="mt-4 text-5xl leading-[0.95] font-semibold md:text-7xl">
          Esta página <span className="font-acento font-normal text-musgo italic">não existe.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted-foreground">
          O endereço pode ter mudado ou ter sido digitado errado.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-12 rounded-full px-6">
            <Link href="/">Ir para o início</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-transparent px-6">
            <Link href="/#projetos">Ver projetos</Link>
          </Button>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

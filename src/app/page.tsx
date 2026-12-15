import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/sections/hero"
import { Projetos } from "@/components/sections/projetos"
import { ComoFunciona } from "@/components/sections/como-funciona"
import { Chamada, Parceiros, Participar } from "@/components/sections/participar"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Projetos />
        <ComoFunciona />
        <Participar />
        <Parceiros />
        <Chamada />
      </main>
      <SiteFooter />
    </>
  )
}

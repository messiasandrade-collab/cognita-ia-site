import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/sections/hero"
import { Projetos } from "@/components/sections/projetos"
import { Caminhada } from "@/components/sections/caminhada"
import { Galeria } from "@/components/sections/galeria"
import { Parceiros, Participar } from "@/components/sections/participar"
import { Chamada } from "@/components/sections/chamada"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Projetos />
        <Caminhada />
        <Galeria />
        <Participar />
        <Parceiros />
        <Chamada />
      </main>
      <SiteFooter />
    </>
  )
}

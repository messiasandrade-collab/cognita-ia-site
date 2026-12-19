import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/sections/hero"
import { Projetos } from "@/components/sections/projetos"
import { Caminhada } from "@/components/sections/caminhada"
import { Galeria } from "@/components/sections/galeria"
import { UltimasNovidades } from "@/components/sections/ultimas-novidades"
import { Parceiros, Participar } from "@/components/sections/participar"
import { Chamada } from "@/components/sections/chamada"
import { projetos } from "@/content/site"
import { eventosDoSite, textosDaPagina } from "@/server/conteudo"

export default async function Home() {
  // Eventos e textos vêm da API (com cache); sem API, os JSON do repositório.
  const [eventos, textos] = await Promise.all([eventosDoSite(), textosDaPagina()])
  const fotos = [...projetos.map((p) => p.imagem), ...eventos.map((e) => e.foto)].filter(
    (f, i, todas) => todas.findIndex((o) => o.src === f.src) === i,
  )

  return (
    <>
      <SiteHeader />
      <main>
        <Hero textos={textos} fotos={fotos} />
        <Projetos />
        <UltimasNovidades />
        <Caminhada />
        <Galeria eventos={eventos} />
        <Participar />
        <Parceiros />
        <Chamada textos={textos} />
      </main>
      <SiteFooter />
    </>
  )
}

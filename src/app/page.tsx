import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/sections/hero"
import { Projetos } from "@/components/sections/projetos"
import { Caminhada } from "@/components/sections/caminhada"
import { Galeria } from "@/components/sections/galeria"
import { UltimasNovidades } from "@/components/sections/ultimas-novidades"
import { Parceiros, Participar } from "@/components/sections/participar"
import { Chamada } from "@/components/sections/chamada"
import { JsonLd, jsonLdOrganizacao, jsonLdSite } from "@/lib/seo"
import { eventosDoSite, novidades, projetosDoSite, textosDaPagina } from "@/server/conteudo"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default async function Home() {
  // Eventos, textos, projetos e últimas novidades entram em paralelo (sem waterfall sequencial).
  const [eventos, textos, projetos, posts] = await Promise.all([
    eventosDoSite(),
    textosDaPagina(),
    projetosDoSite(),
    novidades(0, 3).catch(() => null),
  ])
  const fotos = [...projetos.map((p) => p.imagem), ...eventos.map((e) => e.foto)]
    .filter(
      // a ilustração padrão de projeto sem foto não entra na faixa de fotos
      (f) => !f.src.endsWith(".svg"),
    )
    .filter((f, i, todas) => todas.findIndex((o) => o.src === f.src) === i)

  return (
    <>
      <JsonLd dados={[jsonLdOrganizacao(), jsonLdSite()]} />
      <SiteHeader />
      <main>
        <Hero textos={textos} fotos={fotos} />
        <Projetos projetos={projetos} />
        <UltimasNovidades pagina={posts} />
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

import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Tupã Anhangá, guardião da floresta",
  description:
    "Tupã Anhangá: plataforma aberta de inteligência ambiental para a Amazônia Legal, em desenvolvimento no Cognita Labs.",
}

const frentes = [
  {
    titulo: "Monitoramento por satélite",
    texto: "Focos de calor e alertas de perda florestal reunidos em um só painel.",
  },
  {
    titulo: "IA no próprio aparelho",
    texto: "Análise de imagens direto no navegador, funcionando mesmo sem internet.",
  },
  {
    titulo: "Inteligência comunitária",
    texto: "Moradores e fiscais reportam ocorrências e fortalecem a rede de proteção.",
  },
  {
    titulo: "Alertas rápidos",
    texto: "Do sinal à resposta em horas, para quem precisa agir na floresta.",
  },
]

export default function TupaAnhanga() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-[url(/img/floresta.svg)] bg-cover bg-bottom">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-noite/80 via-noite/20 to-noite"
          />
          <div className="mx-auto w-full max-w-6xl px-6 pt-32 pb-20 md:px-10">
            <Badge
              variant="outline"
              className="h-6 rounded-full border-urucum/50 bg-noite/40 px-2.5 font-mono text-[11px] text-urucum backdrop-blur"
            >
              Em desenvolvimento
            </Badge>
            <h1 className="mt-6 text-6xl leading-[0.9] font-semibold md:text-9xl">Tupã Anhangá</h1>
            <p className="mt-4 font-heading text-2xl text-papel/85 md:text-3xl">Guardião da floresta</p>
            <p className="mt-8 max-w-2xl text-lg text-papel/80">
              Uma plataforma aberta de inteligência ambiental que une satélites, inteligência
              artificial e as comunidades da floresta para detectar queimadas e desmatamento na
              Amazônia Legal em horas, não em semanas.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <h2 className="text-4xl font-semibold md:text-5xl">O que estamos construindo</h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2">
              {frentes.map((f) => (
                <div key={f.titulo} className="bg-noite p-8 md:p-10">
                  <h3 className="text-xl font-semibold">{f.titulo}</h3>
                  <p className="mt-3 text-muted-foreground">{f.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

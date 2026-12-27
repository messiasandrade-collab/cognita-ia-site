import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Logo, LogoMark } from "@/components/brand/logo"
import { LogoMontando } from "@/components/brand/logo-montando"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Marca e design system",
  description: "Logo, cores, tipografia e componentes do Cognita Labs.",
  alternates: { canonical: "/marca/" },
  robots: { index: false, follow: true },
}

const cores = [
  { nome: "Noite", token: "--noite", uso: "Fundo do site" },
  { nome: "Mata", token: "--mata", uso: "Superfícies e cartões" },
  { nome: "Papel", token: "--papel", uso: "Texto principal" },
  { nome: "Musgo", token: "--musgo", uso: "Ações e destaque" },
  { nome: "Igarapé", token: "--igarape", uso: "Estado e dados" },
  { nome: "Tucumã", token: "--tucuma", uso: "Prêmios" },
  { nome: "Várzea", token: "--varzea", uso: "Profundidade" },
  { nome: "Jenipapo", token: "--jenipapo", uso: "Linhas e divisórias" },
]

const downloads = [
  { rotulo: "Símbolo, fundo escuro (SVG)", arquivo: "cognita-simbolo-escuro.svg" },
  { rotulo: "Símbolo, fundo claro (SVG)", arquivo: "cognita-simbolo-claro.svg" },
  { rotulo: "Compacto, fundo escuro (SVG)", arquivo: "cognita-simbolo-compacto-escuro.svg" },
  { rotulo: "Compacto, fundo claro (SVG)", arquivo: "cognita-simbolo-compacto-claro.svg" },
]

const tipos = [
  { nome: "Bricolage Grotesque", uso: "Títulos", classe: "font-heading text-4xl font-semibold" },
  { nome: "Instrument Sans", uso: "Texto corrido e interface", classe: "font-sans text-xl" },
  { nome: "Instrument Serif", uso: "Uma palavra de destaque", classe: "font-acento text-4xl italic" },
  { nome: "JetBrains Mono", uso: "Status, datas e dados", classe: "font-mono text-lg" },
]

function Bloco({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="border-t py-16">
      <h2 className="mb-10 text-3xl font-semibold">{titulo}</h2>
      {children}
    </section>
  )
}

export default function Marca() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-16 md:px-10">
        <h1 className="text-5xl font-semibold md:text-7xl">Marca e design system</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Referência para quem cria peças, páginas ou projetos com a identidade do Cognita Labs. Os tokens ficam em{" "}
          <code className="font-mono text-papel">src/app/globals.css</code>.
        </p>

        <Bloco titulo="Logo">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="grid aspect-video place-items-center rounded-2xl border bg-noite text-papel">
              <LogoMontando
                className="size-36 cursor-pointer"
                title="Símbolo Cognita Labs se montando (clique para repetir)"
              />
            </div>
            <div className="grid aspect-video place-items-center rounded-2xl border bg-noite">
              <Logo className="scale-150" />
            </div>
            <div className="flex aspect-video items-center justify-center gap-6 rounded-2xl border bg-noite text-papel">
              <LogoMark className="size-16" />
              <LogoMark className="size-8" />
              <LogoMark className="size-4" />
            </div>
          </div>
          <div className="mt-6 grid max-w-3xl gap-4 text-muted-foreground">
            <p>
              O símbolo parte da logo que o laboratório já usava: meio cérebro formando o C, com trilhas de circuito
              saindo para a direita. A semente no centro é a ideia; a faísca na ponta da trilha é o projeto indo para o
              mundo. A versão completa vale de 64 px para cima; abaixo disso, use a compacta.
            </p>
            <p>Mantenha um respiro de pelo menos metade da altura do símbolo em volta dele.</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-3">
            {downloads.map((d) => (
              <li key={d.arquivo}>
                <Button asChild variant="outline" className="rounded-full bg-transparent">
                  <a href={`/marca/${d.arquivo}`} download>
                    {d.rotulo}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </Bloco>

        <Bloco titulo="Cores">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {cores.map((c) => (
              <div key={c.token} className="overflow-hidden rounded-2xl border">
                <div className="h-24" style={{ background: `var(${c.token})` }} />
                <div className="p-4">
                  <p className="font-semibold">{c.nome}</p>
                  <p className="font-mono text-xs text-muted-foreground">{c.token}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.uso}</p>
                </div>
              </div>
            ))}
          </div>
        </Bloco>

        <Bloco titulo="Tipografia">
          <div className="flex flex-col gap-8">
            {tipos.map((t) => (
              <div key={t.nome} className="grid gap-2 md:grid-cols-[220px_1fr] md:items-baseline">
                <p className="text-sm text-muted-foreground">
                  {t.nome}, {t.uso.toLowerCase()}
                </p>
                <p className={t.classe}>Ideias viram projetos de verdade</p>
              </div>
            ))}
          </div>
        </Bloco>

        <Bloco titulo="Componentes">
          <div className="flex flex-wrap items-center gap-4">
            <Button className="h-11 rounded-full px-5">Ação principal</Button>
            <Button variant="outline" className="h-11 rounded-full bg-transparent px-5">
              Ação secundária
            </Button>
            <Badge
              variant="outline"
              className="h-6 rounded-full border-musgo/40 px-2.5 font-mono text-[11px] text-musgo"
            >
              Em desenvolvimento
            </Badge>
            <Badge
              variant="outline"
              className="h-6 rounded-full border-igarape/40 px-2.5 font-mono text-[11px] text-igarape"
            >
              Comunidade ativa
            </Badge>
          </div>
        </Bloco>

        <Bloco titulo="Movimento">
          <ul className="flex max-w-2xl flex-col gap-3 text-muted-foreground">
            <li>Uma entrada animada no topo da página. As outras seções não animam ao aparecer.</li>
            <li>O resto do movimento responde à rolagem ou ao ponteiro.</li>
            <li>Curva padrão: cubic-bezier(0.22, 1, 0.36, 1), token --ease-cinema.</li>
            <li>Com redução de movimento ativada no sistema, tudo aparece no estado final.</li>
          </ul>
        </Bloco>
      </main>
      <SiteFooter />
    </>
  )
}

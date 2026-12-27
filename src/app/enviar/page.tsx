import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FormularioEnvio } from "@/components/formulario-envio"
import { JsonLd, jsonLdBreadcrumbs } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Enviar ideia, projeto ou proposta",
  description: "Envie sua ideia, seu projeto ou uma proposta de parceria para o Cognita Labs.",
  alternates: { canonical: "/enviar/" },
  openGraph: {
    url: "/enviar/",
    title: "Enviar ideia, projeto ou proposta | Cognita Labs",
    description: "Envie sua ideia, seu projeto ou uma proposta de parceria para o Cognita Labs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enviar ideia, projeto ou proposta | Cognita Labs",
    description: "Envie sua ideia, seu projeto ou uma proposta de parceria para o Cognita Labs.",
  },
}

export default function Enviar() {
  return (
    <>
      <JsonLd
        dados={jsonLdBreadcrumbs([
          { nome: "Início", caminho: "/" },
          { nome: "Enviar ideia", caminho: "/enviar/" },
        ])}
      />
      <SiteHeader />
      <main>
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-32 pb-24 md:grid-cols-[0.8fr_1.2fr] md:px-10">
          <div>
            <h1 className="text-5xl leading-[0.95] font-semibold md:text-6xl">
              Conte sua <span className="font-acento font-normal text-musgo italic">ideia</span>
            </h1>
            <p className="mt-6 max-w-sm text-lg text-muted-foreground">
              A equipe do laboratório lê cada envio e responde por e-mail.
            </p>
          </div>
          <FormularioEnvio />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

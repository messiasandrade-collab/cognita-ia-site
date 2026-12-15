import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FormularioEnvio } from "@/components/formulario-envio"

export const metadata: Metadata = {
  title: "Enviar ideia, projeto ou proposta",
  description: "Envie sua ideia, seu projeto ou uma proposta de parceria para o Cognita Labs.",
}

export default function Enviar() {
  return (
    <>
      <SiteHeader />
      <main className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--tucuma),var(--urucum)_40%,var(--acai)_75%,transparent_76%)] opacity-25 blur-2xl"
        />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-32 pb-24 md:grid-cols-[0.8fr_1.2fr] md:px-10">
          <div>
            <h1 className="text-5xl leading-[0.95] font-semibold md:text-6xl">
              Conte sua <span className="font-acento font-normal text-urucum italic">ideia</span>
            </h1>
            <p className="mt-6 max-w-sm text-lg text-muted-foreground">
              Ideia, projeto em andamento ou proposta de parceria. A equipe do laboratório lê cada
              envio e responde por e-mail.
            </p>
          </div>
          <FormularioEnvio />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

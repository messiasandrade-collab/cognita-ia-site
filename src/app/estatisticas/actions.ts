"use server"

import { headers } from "next/headers"
import { after } from "next/server"
import { z } from "zod"
import { chamarApi } from "@/server/api"
import { navegadorDe, sistemaDe } from "@/lib/agente"

// Estatísticas de acesso (só depois do aceite no aviso de privacidade). Nunca lançam erro:
// se a API estiver fora, a visita simplesmente não é contada e o site segue normal.

const visita = z.object({
  visitante: z.uuid(),
  caminho: z.string().startsWith("/").max(500),
  referencia: z.string().max(500).optional(),
  celular: z.boolean(),
})

export async function registrarVisita(dados: z.input<typeof visita>) {
  const lido = visita.safeParse(dados)
  if (!lido.success) return
  const ua = (await headers()).get("user-agent") ?? ""
  gravarDepois("/api/public/visitas", { ...lido.data, navegador: navegadorDe(ua), sistema: sistemaDe(ua) })
}

export async function registrarConsentimento(aceitou: boolean) {
  gravarDepois("/api/public/consentimentos", { aceitou: aceitou === true })
}

/** Responde na hora e grava depois: ninguém espera o banco por causa de estatística. */
function gravarDepois(caminho: string, corpo: unknown) {
  after(() => chamarApi(caminho, { metodo: "POST", corpo }).catch(() => undefined))
}

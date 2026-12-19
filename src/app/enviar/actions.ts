"use server"

import { z } from "zod"
import { chamarApi } from "@/server/api"
import { comoResultado, type Resultado } from "@/server/acao"

// Entrada pública (sem login): grava o envio no back-office para a curadoria.
// O e-mail para o laboratório continua saindo pelo formulário; os dois caminhos são independentes.

const envio = z.object({
  tipo: z.enum(["ideia", "projeto", "parceria"]),
  nome: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  vinculo: z.string().trim().max(200).optional(),
  titulo: z.string().trim().min(1).max(200),
  descricao: z.string().trim().min(1).max(5000),
  estagio: z.string().trim().max(100).optional(),
  link: z.union([z.url({ protocol: /^https?$/ }), z.literal("")]).optional(),
  /** Campo-isca: invisível para pessoas; robôs preenchem. */
  _honey: z.string().optional(),
})

export type DadosEnvio = z.input<typeof envio>

export async function registrarEnvio(dados: DadosEnvio): Promise<Resultado> {
  const lido = envio.safeParse(dados)
  if (!lido.success) return { ok: false, erro: "Confira os campos do formulário." }
  const { _honey, tipo, link, ...resto } = lido.data
  // Robô: responde "ok" sem gravar nada, para ele não tentar de novo.
  if (_honey) return { ok: true, dados: undefined }
  try {
    await chamarApi("/api/public/envios", {
      metodo: "POST",
      corpo: { ...resto, tipo: tipo.toUpperCase(), link: link || undefined },
    })
    return { ok: true, dados: undefined }
  } catch (e) {
    return comoResultado(e)
  }
}

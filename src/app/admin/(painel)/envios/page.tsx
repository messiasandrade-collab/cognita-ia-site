import { z } from "zod"
import { CabecalhoSecao } from "@/components/admin/cabecalho-secao"
import { Envios } from "@/components/admin/envios"
import { chamarApi } from "@/server/api"
import { envio } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Envios" }

export default async function PaginaEnvios() {
  const { token } = await exigirUsuario()
  const lista = await chamarApi("/api/admin/envios", { token, esquema: z.array(envio) })
  return (
    <>
      <CabecalhoSecao
        titulo="Envios"
        descricao="Ideias, projetos e parcerias que chegam pelo site. Também vão por e-mail; aqui a equipe decide os próximos passos."
      />
      <Envios lista={lista} />
    </>
  )
}

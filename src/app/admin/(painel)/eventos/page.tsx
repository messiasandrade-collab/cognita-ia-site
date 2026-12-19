import { z } from "zod"
import { CabecalhoSecao } from "@/components/admin/cabecalho-secao"
import { Eventos } from "@/components/admin/eventos"
import { chamarApi } from "@/server/api"
import { evento } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Eventos" }

export default async function PaginaEventos() {
  const { usuario: eu, token } = await exigirUsuario()
  const lista = await chamarApi("/api/admin/eventos", { token, esquema: z.array(evento) })
  return (
    <>
      <CabecalhoSecao
        titulo="Eventos"
        descricao="Galeria da página inicial. Só aparecem no site os eventos publicados e com foto."
      />
      <Eventos eu={eu} lista={lista} />
    </>
  )
}

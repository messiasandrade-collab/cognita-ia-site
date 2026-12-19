import { z } from "zod"
import { PaginaPainel } from "@/components/admin/pagina-painel"
import { Eventos } from "@/components/admin/eventos"
import { chamarApi } from "@/server/api"
import { evento } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Eventos" }

export default async function PaginaEventos() {
  const { usuario: eu, token } = await exigirUsuario()
  const lista = await chamarApi("/api/admin/eventos", { token, esquema: z.array(evento) })
  return (
    <PaginaPainel
      titulo="Eventos"
      descricao="Galeria da página inicial. Só aparecem no site os eventos publicados e com foto."
    >
      <Eventos eu={eu} lista={lista} />
    </PaginaPainel>
  )
}

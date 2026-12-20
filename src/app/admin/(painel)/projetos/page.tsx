import { z } from "zod"
import { PaginaPainel } from "@/components/admin/pagina-painel"
import { ProjetosPainel } from "@/components/admin/projetos-painel"
import { chamarApi } from "@/server/api"
import { projeto } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Projetos" }

export default async function PaginaProjetos() {
  const { usuario: eu, token } = await exigirUsuario()
  const lista = await chamarApi("/api/admin/projetos", { token, esquema: z.array(projeto) })
  return (
    <PaginaPainel
      titulo="Projetos"
      descricao="Vitrine do laboratório. Projetos podem nascer como rascunho no evento e ser completados aqui."
    >
      <ProjetosPainel eu={eu} lista={lista} />
    </PaginaPainel>
  )
}

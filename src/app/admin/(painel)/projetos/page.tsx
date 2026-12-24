import { z } from "zod"
import { PaginaPainel } from "@/components/admin/pagina-painel"
import { ProjetosPainel } from "@/components/admin/projetos-painel"
import { chamarApi } from "@/server/api"
import { projeto } from "@/server/esquemas"
import { carregarComSessao } from "@/server/sessao"

export const metadata = { title: "Projetos" }

export default async function PaginaProjetos() {
  const { usuario: eu, dados: lista } = await carregarComSessao((token) =>
    chamarApi("/api/admin/projetos", { token, esquema: z.array(projeto) }),
  )
  return (
    <PaginaPainel
      titulo="Projetos"
      descricao="Vitrine do laboratório. Projetos podem nascer como rascunho no evento e ser completados aqui."
    >
      <ProjetosPainel eu={eu} lista={lista} />
    </PaginaPainel>
  )
}

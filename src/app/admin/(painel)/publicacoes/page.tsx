import { z } from "zod"
import { PaginaPainel } from "@/components/admin/pagina-painel"
import { Publicacoes } from "@/components/admin/publicacoes"
import { chamarApi } from "@/server/api"
import { publicacao } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Publicações" }

export default async function PaginaPublicacoes() {
  const { token } = await exigirUsuario()
  const lista = await chamarApi("/api/admin/publicacoes", { token, esquema: z.array(publicacao) })
  return (
    <PaginaPainel titulo="Publicações" descricao="Artigos do laboratório por DOI, com dados do Crossref.">
      <Publicacoes lista={lista} />
    </PaginaPainel>
  )
}

import { z } from "zod"
import { PaginaPainel } from "@/components/admin/pagina-painel"
import { Usuarios } from "@/components/admin/usuarios"
import { chamarApi } from "@/server/api"
import { usuario } from "@/server/esquemas"
import { carregarComSessao } from "@/server/sessao"

export const metadata = { title: "Usuários" }

export default async function PaginaUsuarios() {
  const { usuario: eu, dados: equipe } = await carregarComSessao(
    (token) => chamarApi("/api/admin/usuarios", { token, esquema: z.array(usuario) }),
    { apenasAdmin: true },
  )
  return (
    <PaginaPainel
      titulo="Usuários"
      descricao="Quem acessa o painel. Editor publica o próprio conteúdo; admin gerencia tudo."
    >
      <Usuarios eu={eu} equipe={equipe} />
    </PaginaPainel>
  )
}

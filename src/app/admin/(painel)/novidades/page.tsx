import { CabecalhoSecao } from "@/components/admin/cabecalho-secao"
import { Novidades } from "@/components/admin/novidades"
import { chamarApi } from "@/server/api"
import { pagina, post } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Novidades" }

export default async function PaginaNovidades() {
  const { usuario: eu, token } = await exigirUsuario()
  const posts = await chamarApi("/api/admin/posts?pagina=0&tamanho=50", { token, esquema: pagina(post) })
  return (
    <>
      <CabecalhoSecao titulo="Novidades" descricao="Rascunhos e posts publicados em /novidades." />
      <Novidades eu={eu} posts={posts.itens} />
    </>
  )
}

import { PaginaPainel } from "@/components/admin/pagina-painel"
import { Novidades } from "@/components/admin/novidades"
import { chamarApi } from "@/server/api"
import { pagina, post } from "@/server/esquemas"
import { carregarComSessao } from "@/server/sessao"

export const metadata = { title: "Novidades" }

export default async function PaginaNovidades() {
  const { usuario: eu, dados: posts } = await carregarComSessao((token) =>
    chamarApi("/api/admin/posts?pagina=0&tamanho=50", { token, esquema: pagina(post) }),
  )
  return (
    <PaginaPainel titulo="Novidades" descricao="Rascunhos e posts publicados em /novidades.">
      <Novidades eu={eu} posts={posts.itens} />
    </PaginaPainel>
  )
}

import { z } from "zod"
import { PaginaPainel } from "@/components/admin/pagina-painel"
import { Eventos } from "@/components/admin/eventos"
import { chamarApi } from "@/server/api"
import { projetos as projetosDoJson } from "@/content/site"
import { evento, projeto } from "@/server/esquemas"
import { carregarComSessao } from "@/server/sessao"

export const metadata = { title: "Eventos" }

export default async function PaginaEventos() {
  const {
    usuario: eu,
    dados: [lista, cadastrados],
  } = await carregarComSessao((token) =>
    Promise.all([
      chamarApi("/api/admin/eventos", { token, esquema: z.array(evento) }),
      chamarApi("/api/admin/projetos", { token, esquema: z.array(projeto) }),
    ]),
  )
  // Projetos do site (JSON) + os do painel, inclusive rascunhos; o do painel vale se o slug repetir.
  const doPainel = new Set(cadastrados.map((p) => p.slug))
  const projetos = [
    ...projetosDoJson.filter((p) => !doPainel.has(p.slug)).map((p) => ({ valor: p.slug, rotulo: p.nome })),
    ...cadastrados.map((p) => ({ valor: p.slug, rotulo: p.publicado ? p.nome : `${p.nome} (rascunho)` })),
  ]
  return (
    <PaginaPainel
      titulo="Eventos"
      descricao="Galeria da página inicial. Só aparecem no site os eventos publicados e com foto."
    >
      <Eventos eu={eu} lista={lista} projetos={projetos} />
    </PaginaPainel>
  )
}

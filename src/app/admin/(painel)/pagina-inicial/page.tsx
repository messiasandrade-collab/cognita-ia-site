import { PaginaPainel } from "@/components/admin/pagina-painel"
import { PaginaInicial } from "@/components/admin/pagina-inicial"
import { chamarApi } from "@/server/api"
import { textosPagina } from "@/server/esquemas"
import { carregarComSessao } from "@/server/sessao"

export const metadata = { title: "Página inicial" }

export default async function PaginaTextos() {
  const {
    dados: { textos },
  } = await carregarComSessao(() => chamarApi("/api/public/pagina-inicial", { esquema: textosPagina }), {
    apenasAdmin: true,
  })
  return (
    <PaginaPainel
      titulo="Página inicial"
      descricao="Textos do topo e da chamada final. A prévia ao lado usa os mesmos componentes do site."
    >
      <PaginaInicial personalizados={textos} />
    </PaginaPainel>
  )
}

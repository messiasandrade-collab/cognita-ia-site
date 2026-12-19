import { redirect } from "next/navigation"
import { CabecalhoSecao } from "@/components/admin/cabecalho-secao"
import { PaginaInicial } from "@/components/admin/pagina-inicial"
import { chamarApi } from "@/server/api"
import { textosPagina } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Página inicial" }

export default async function PaginaTextos() {
  const { usuario: eu } = await exigirUsuario()
  if (eu.papel !== "ADMIN") redirect("/admin/")
  const { textos } = await chamarApi("/api/public/pagina-inicial", { esquema: textosPagina })
  return (
    <>
      <CabecalhoSecao
        titulo="Página inicial"
        descricao="Textos do topo e da chamada final. A prévia ao lado usa os mesmos componentes do site."
      />
      <PaginaInicial personalizados={textos} />
    </>
  )
}

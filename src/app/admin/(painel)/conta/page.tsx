import { CabecalhoSecao } from "@/components/admin/cabecalho-secao"
import { Conta } from "@/components/admin/conta"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Minha conta" }

export default async function PaginaConta() {
  await exigirUsuario()
  return (
    <>
      <CabecalhoSecao titulo="Minha conta" descricao="Troque sua senha." />
      <Conta />
    </>
  )
}

import { PaginaPainel } from "@/components/admin/pagina-painel"
import { Conta } from "@/components/admin/conta"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Minha conta" }

export default async function PaginaConta() {
  await exigirUsuario()
  return (
    <PaginaPainel titulo="Minha conta" descricao="Troque sua senha.">
      <Conta />
    </PaginaPainel>
  )
}

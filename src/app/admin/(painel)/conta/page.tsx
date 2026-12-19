import { PaginaPainel } from "@/components/admin/pagina-painel"
import { Conta } from "@/components/admin/conta"
import { avatarDe } from "@/server/avatar"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Minha conta" }

export default async function PaginaConta() {
  const { usuario: eu } = await exigirUsuario()
  return (
    <PaginaPainel titulo="Minha conta" descricao="Sua foto e sua senha.">
      <Conta eu={eu} avatar={avatarDe(eu)} />
    </PaginaPainel>
  )
}

import type { Metadata } from "next"
import { z } from "zod"
import { SiteHeader } from "@/components/site-header"
import { Painel } from "@/components/admin/painel"
import { chamarApi } from "@/server/api"
import { envio, evento, pagina, post, publicacao, textosPagina, usuario } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata: Metadata = { title: "Painel", robots: { index: false, follow: false } }

// Sem sessão, exigirUsuario() redireciona para /admin/entrar/. Os dados vêm da API no servidor.
export default async function Admin() {
  const { usuario: eu, token } = await exigirUsuario()
  const [posts, publicacoes, equipe, envios, eventos, textos] = await Promise.all([
    chamarApi("/api/admin/posts?pagina=0&tamanho=50", { token, esquema: pagina(post) }),
    chamarApi("/api/admin/publicacoes", { token, esquema: z.array(publicacao) }),
    eu.papel === "ADMIN" ? chamarApi("/api/admin/usuarios", { token, esquema: z.array(usuario) }) : Promise.resolve([]),
    chamarApi("/api/admin/envios", { token, esquema: z.array(envio) }),
    chamarApi("/api/admin/eventos", { token, esquema: z.array(evento) }),
    chamarApi("/api/public/pagina-inicial", { esquema: textosPagina }),
  ])

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10">
        <Painel
          eu={eu}
          posts={posts.itens}
          publicacoes={publicacoes}
          equipe={equipe}
          envios={envios}
          eventos={eventos}
          textos={textos.textos}
        />
      </main>
    </>
  )
}

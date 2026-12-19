import Link from "next/link"
import { z } from "zod"
import { CabecalhoSecao } from "@/components/admin/cabecalho-secao"
import { chamarApi } from "@/server/api"
import { envio, evento, pagina, post, publicacao } from "@/server/esquemas"
import { exigirUsuario } from "@/server/sessao"

export const metadata = { title: "Visão geral" }

export default async function VisaoGeral() {
  const { usuario: eu, token } = await exigirUsuario()
  const [envios, posts, publicacoes, eventos] = await Promise.all([
    chamarApi("/api/admin/envios", { token, esquema: z.array(envio) }),
    chamarApi("/api/admin/posts?pagina=0&tamanho=1", { token, esquema: pagina(post) }),
    chamarApi("/api/admin/publicacoes", { token, esquema: z.array(publicacao) }),
    chamarApi("/api/admin/eventos", { token, esquema: z.array(evento) }),
  ])
  const cartoes = [
    { titulo: "Envios novos", valor: envios.filter((e) => e.status === "NOVO").length, href: "/admin/envios/" },
    { titulo: "Novidades", valor: posts.total, href: "/admin/novidades/" },
    { titulo: "Publicações", valor: publicacoes.length, href: "/admin/publicacoes/" },
    { titulo: "Eventos", valor: eventos.length, href: "/admin/eventos/" },
  ]

  return (
    <>
      <CabecalhoSecao titulo={`Olá, ${eu.nome.split(" ")[0]}`} descricao="O que está acontecendo no laboratório." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cartoes.map((c) => (
          <li key={c.titulo}>
            <Link
              href={c.href}
              className="flex flex-col gap-2 rounded-2xl border bg-card p-6 transition-colors hover:border-musgo/60"
            >
              <span className="text-sm text-muted-foreground">{c.titulo}</span>
              <span className="font-heading text-4xl font-semibold tabular-nums">{c.valor}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

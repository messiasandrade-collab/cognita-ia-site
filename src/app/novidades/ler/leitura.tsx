"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Markdown } from "@/components/conteudo/markdown"
import { Estado } from "@/components/conteudo/estado"
import { apiConfigurada, dataCurta, ErroApi, publico, type Post } from "@/lib/api"

export function Leitura() {
  const slug = useSearchParams().get("slug") ?? ""
  const [post, setPost] = useState<Post | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    if (!apiConfigurada || !slug) return
    publico
      .post(slug)
      .then((p) => {
        setPost(p)
        document.title = `${p.titulo} | Cognita Labs`
      })
      .catch((e) => setErro(e instanceof ErroApi && e.status === 404 ? "Esta novidade não existe ou saiu do ar." : "Não foi possível carregar esta novidade."))
  }, [slug])

  if (!apiConfigurada || !slug) return <Estado tipo="vazio">Esta novidade não existe ou saiu do ar.</Estado>
  if (erro) return <Estado tipo="erro">{erro}</Estado>
  if (!post) return <div className="h-96 animate-pulse rounded-3xl bg-mata" aria-busy="true" aria-label="Carregando" />

  return (
    <article>
      <Link href="/novidades" className="text-sm text-muted-foreground hover:text-papel">
        Todas as novidades
      </Link>
      <p className="mt-8 font-mono text-sm text-muted-foreground">{dataCurta(post.publicadoEm)}</p>
      <h1 className="mt-3 text-4xl leading-tight font-semibold md:text-6xl">{post.titulo}</h1>
      {post.resumo && <p className="mt-6 text-xl text-muted-foreground">{post.resumo}</p>}
      {post.capaUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- capa vem de URL externa informada no painel
        <img src={post.capaUrl} alt="" className="mt-10 aspect-[16/9] w-full rounded-3xl border object-cover" />
      )}
      <div className="mt-10">
        <Markdown texto={post.corpo ?? ""} />
      </div>
      {post.tags.length > 0 && (
        <ul className="mt-12 flex flex-wrap gap-2" aria-label="Temas">
          {post.tags.map((t) => (
            <li key={t} className="rounded-full border bg-secondary/60 px-3 py-1 text-sm">
              {t}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

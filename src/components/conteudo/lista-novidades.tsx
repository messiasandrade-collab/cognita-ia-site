"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { CardPost } from "@/components/conteudo/card-post"
import { Estado } from "@/components/conteudo/estado"
import { apiConfigurada, publico, type Post } from "@/lib/api"

const TAMANHO = 9

export function ListaNovidades() {
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [total, setTotal] = useState(0)
  const [pagina, setPagina] = useState(0)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    if (!apiConfigurada) return
    let vivo = true
    publico
      .posts(pagina, TAMANHO)
      .then((p) => {
        if (!vivo) return
        setPosts((antes) => (pagina === 0 ? p.itens : [...(antes ?? []), ...p.itens]))
        setTotal(p.total)
      })
      .catch(() => vivo && setErro(true))
    return () => {
      vivo = false
    }
  }, [pagina])

  if (!apiConfigurada) return <Estado tipo="vazio">As novidades do laboratório aparecem aqui em breve.</Estado>
  if (erro) return <Estado tipo="erro">Não foi possível carregar as novidades. Recarregue a página em alguns instantes.</Estado>
  if (!posts) return <Estado tipo="carregando" />
  if (posts.length === 0) return <Estado tipo="vazio">Ainda não há novidades publicadas.</Estado>

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((p) => (
          <div key={p.id} className="relative">
            <CardPost post={p} />
          </div>
        ))}
      </div>
      {posts.length < total && (
        <Button variant="outline" className="h-11 self-center rounded-full bg-transparent px-6" onClick={() => setPagina((n) => n + 1)}>
          Carregar mais
        </Button>
      )}
    </div>
  )
}

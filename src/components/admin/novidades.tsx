"use client"

import { useCallback, useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Aviso, Campo, CampoTexto } from "@/components/admin/campos"
import { Markdown } from "@/components/conteudo/markdown"
import { chamar, dataCurta, ErroApi, type Post, type Sessao } from "@/lib/api"

type Formulario = { titulo: string; resumo: string; corpo: string; capaUrl: string; tags: string }
const vazio: Formulario = { titulo: "", resumo: "", corpo: "", capaUrl: "", tags: "" }

export function Novidades({ sessao, aoExpirar }: { sessao: Sessao; aoExpirar: () => void }) {
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [editando, setEditando] = useState<Post | "novo" | null>(null)
  const [form, setForm] = useState<Formulario>(vazio)
  const [previa, setPrevia] = useState(false)
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const eu = sessao.usuario

  const tratar = useCallback(
    (e: unknown) => {
      if (e instanceof ErroApi && e.status === 401) return aoExpirar()
      setAviso({ tipo: "erro", texto: e instanceof ErroApi ? e.message : "Não foi possível conectar ao servidor." })
    },
    [aoExpirar]
  )

  const carregar = useCallback(() => {
    chamar<Post[]>("/api/admin/posts", { token: sessao.token }).then(setPosts).catch(tratar)
  }, [sessao.token, tratar])

  useEffect(carregar, [carregar])

  function abrir(p: Post | "novo") {
    setEditando(p)
    setPrevia(false)
    setAviso(null)
    setForm(
      p === "novo"
        ? vazio
        : { titulo: p.titulo, resumo: p.resumo ?? "", corpo: p.corpo ?? "", capaUrl: p.capaUrl ?? "", tags: p.tags.join(", ") }
    )
  }

  async function salvar(publicar: boolean) {
    const corpo = JSON.stringify({
      titulo: form.titulo,
      resumo: form.resumo,
      corpo: form.corpo,
      capaUrl: form.capaUrl,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    })
    try {
      const salvo =
        editando === "novo"
          ? await chamar<Post>("/api/admin/posts", { method: "POST", body: corpo, token: sessao.token })
          : await chamar<Post>(`/api/admin/posts/${(editando as Post).id}`, { method: "PUT", body: corpo, token: sessao.token })
      if (publicar && salvo.status !== "PUBLICADO") {
        await chamar(`/api/admin/posts/${salvo.id}/publicar`, { method: "POST", token: sessao.token })
      }
      setEditando(null)
      setAviso({ tipo: "ok", texto: publicar ? "Publicado no site." : "Rascunho salvo." })
      carregar()
    } catch (e) {
      tratar(e)
    }
  }

  async function acao(p: Post, tipo: "publicar" | "despublicar" | "remover") {
    if (tipo === "remover" && !confirm(`Apagar "${p.titulo}"? Não dá para desfazer.`)) return
    try {
      await chamar(tipo === "remover" ? `/api/admin/posts/${p.id}` : `/api/admin/posts/${p.id}/${tipo}`, {
        method: tipo === "remover" ? "DELETE" : "POST",
        token: sessao.token,
      })
      setAviso({ tipo: "ok", texto: tipo === "remover" ? "Post apagado." : tipo === "publicar" ? "Publicado no site." : "Saiu do site e voltou para rascunho." })
      carregar()
    } catch (e) {
      tratar(e)
    }
  }

  if (editando) {
    return (
      <form
        className="flex flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault()
          salvar(false)
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">{editando === "novo" ? "Nova novidade" : "Editar novidade"}</h2>
          <Button type="button" variant="ghost" onClick={() => setEditando(null)}>
            Cancelar
          </Button>
        </div>
        <Campo id="titulo" rotulo="Título" required maxLength={200} value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} />
        <Campo id="resumo" rotulo="Resumo" maxLength={500} value={form.resumo} onChange={(e) => setForm({ ...form, resumo: e.target.value })} />
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Texto (Markdown)</span>
            <Button type="button" variant="ghost" size="sm" onClick={() => setPrevia(!previa)}>
              {previa ? "Editar texto" : "Ver prévia"}
            </Button>
          </div>
          {previa ? (
            <div className="min-h-64 rounded-xl border p-6">
              <Markdown texto={form.corpo || "Nada escrito ainda."} />
            </div>
          ) : (
            <CampoTexto id="corpo" rotulo="Texto" className="[&>label]:sr-only" rows={14} value={form.corpo} onChange={(e) => setForm({ ...form, corpo: e.target.value })} />
          )}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Campo id="capa" rotulo="Imagem de capa (URL, opcional)" type="url" placeholder="https://" value={form.capaUrl} onChange={(e) => setForm({ ...form, capaUrl: e.target.value })} />
          <Campo id="tags" rotulo="Temas, separados por vírgula" placeholder="eventos, vagas" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
        </div>
        {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" variant="outline" className="h-11 rounded-full bg-transparent px-5">
            Salvar rascunho
          </Button>
          <Button type="button" className="h-11 rounded-full px-5" onClick={() => salvar(true)}>
            Salvar e publicar
          </Button>
        </div>
      </form>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">Novidades</h2>
        <Button className="h-10 rounded-full px-5" onClick={() => abrir("novo")}>
          Nova novidade
        </Button>
      </div>
      {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
      {!posts ? (
        <p className="text-muted-foreground">Carregando...</p>
      ) : posts.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-8 text-muted-foreground">Nenhuma novidade ainda. Comece pela primeira.</p>
      ) : (
        <ul className="divide-y rounded-2xl border">
          {posts.map((p) => {
            const minha = eu.papel === "ADMIN" || p.autorId === eu.id
            return (
              <li key={p.id} className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={p.status === "PUBLICADO" ? "border-igarape/40 font-mono text-[11px] text-igarape" : "font-mono text-[11px] text-muted-foreground"}
                    >
                      {p.status === "PUBLICADO" ? "Publicado" : "Rascunho"}
                    </Badge>
                    <span className="font-mono text-xs text-muted-foreground">{dataCurta(p.publicadoEm ?? p.criadoEm)}</span>
                  </div>
                  <p className="mt-1 truncate font-medium">{p.titulo}</p>
                </div>
                {minha && (
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="bg-transparent" onClick={() => abrir(p)}>
                      Editar
                    </Button>
                    {p.status === "PUBLICADO" ? (
                      <Button size="sm" variant="outline" className="bg-transparent" onClick={() => acao(p, "despublicar")}>
                        Tirar do site
                      </Button>
                    ) : (
                      <Button size="sm" onClick={() => acao(p, "publicar")}>
                        Publicar
                      </Button>
                    )}
                    <Button size="sm" variant="ghost" className="text-destructive" onClick={() => acao(p, "remover")}>
                      Apagar
                    </Button>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

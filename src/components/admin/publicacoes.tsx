"use client"

import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Aviso, Campo, CampoTexto } from "@/components/admin/campos"
import { chamar, ErroApi, type MetadadosDoi, type Publicacao, type Sessao } from "@/lib/api"

type Form = { doi: string; titulo: string; autores: string; veiculo: string; ano: string; resumo: string }
const vazio: Form = { doi: "", titulo: "", autores: "", veiculo: "", ano: "", resumo: "" }

export function Publicacoes({ sessao, aoExpirar }: { sessao: Sessao; aoExpirar: () => void }) {
  const [lista, setLista] = useState<Publicacao[] | null>(null)
  const [form, setForm] = useState<Form>(vazio)
  const [buscando, setBuscando] = useState(false)
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)

  const tratar = useCallback(
    (e: unknown) => {
      if (e instanceof ErroApi && e.status === 401) return aoExpirar()
      setAviso({ tipo: "erro", texto: e instanceof ErroApi ? e.message : "Não foi possível conectar ao servidor." })
    },
    [aoExpirar]
  )

  const carregar = useCallback(() => {
    chamar<Publicacao[]>("/api/admin/publicacoes", { token: sessao.token }).then(setLista).catch(tratar)
  }, [sessao.token, tratar])

  useEffect(carregar, [carregar])

  async function buscar() {
    if (!form.doi.trim()) return
    setBuscando(true)
    setAviso(null)
    try {
      const d = await chamar<MetadadosDoi>(`/api/admin/publicacoes/consulta?doi=${encodeURIComponent(form.doi)}`, { token: sessao.token })
      setForm({
        ...form,
        titulo: d.titulo ?? "",
        autores: (d.autores ?? []).join("; "),
        veiculo: d.veiculo ?? "",
        ano: d.ano ? String(d.ano) : "",
        resumo: d.resumo ?? "",
      })
      setAviso({ tipo: "ok", texto: "Dados encontrados no Crossref. Confira antes de salvar." })
    } catch (e) {
      tratar(e)
    } finally {
      setBuscando(false)
    }
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault()
    try {
      await chamar("/api/admin/publicacoes", {
        method: "POST",
        token: sessao.token,
        body: JSON.stringify({
          doi: form.doi,
          titulo: form.titulo,
          autores: form.autores.split(";").map((a) => a.trim()).filter(Boolean),
          veiculo: form.veiculo,
          ano: form.ano ? Number(form.ano) : null,
          resumo: form.resumo,
        }),
      })
      setForm(vazio)
      setAviso({ tipo: "ok", texto: "Publicação registrada e visível no site." })
      carregar()
    } catch (e) {
      tratar(e)
    }
  }

  async function remover(p: Publicacao) {
    if (!confirm(`Remover "${p.titulo}" da lista de publicações?`)) return
    try {
      await chamar(`/api/admin/publicacoes/${p.id}`, { method: "DELETE", token: sessao.token })
      carregar()
    } catch (e) {
      tratar(e)
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <form onSubmit={salvar} className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold">Registrar artigo</h2>
        <div className="flex items-end gap-2">
          <Campo id="doi" rotulo="DOI" className="flex-1" placeholder="10.1234/abc ou https://doi.org/10.1234/abc" required value={form.doi} onChange={(e) => setForm({ ...form, doi: e.target.value })} />
          <Button type="button" variant="outline" className="h-11 bg-transparent" disabled={buscando} onClick={buscar}>
            {buscando ? "Buscando..." : "Buscar no Crossref"}
          </Button>
        </div>
        <Campo id="titulo-pub" rotulo="Título" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} />
        <Campo id="autores" rotulo="Autores, separados por ponto e vírgula" value={form.autores} onChange={(e) => setForm({ ...form, autores: e.target.value })} />
        <div className="grid grid-cols-[1fr_7rem] gap-4">
          <Campo id="veiculo" rotulo="Revista ou evento" value={form.veiculo} onChange={(e) => setForm({ ...form, veiculo: e.target.value })} />
          <Campo id="ano" rotulo="Ano" inputMode="numeric" value={form.ano} onChange={(e) => setForm({ ...form, ano: e.target.value.replace(/\D/g, "").slice(0, 4) })} />
        </div>
        <CampoTexto id="resumo-pub" rotulo="Resumo (opcional)" rows={4} value={form.resumo} onChange={(e) => setForm({ ...form, resumo: e.target.value })} />
        {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
        <Button type="submit" className="h-11 self-start rounded-full px-5">
          Registrar publicação
        </Button>
      </form>

      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Registradas</h2>
        {!lista ? (
          <p className="text-muted-foreground">Carregando...</p>
        ) : lista.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-8 text-muted-foreground">Nenhum artigo registrado ainda.</p>
        ) : (
          <ul className="divide-y rounded-2xl border">
            {lista.map((p) => (
              <li key={p.id} className="flex items-start justify-between gap-4 p-4">
                <div className="min-w-0">
                  <p className="font-medium">{p.titulo}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {p.ano ?? "sem ano"}, doi:{p.doi}
                  </p>
                </div>
                <Button size="sm" variant="ghost" className="shrink-0 text-destructive" onClick={() => remover(p)}>
                  Remover
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

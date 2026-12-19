"use client"

import Image from "next/image"
import { useRef, useState, useTransition } from "react"
import { ImageUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Aviso, Campo, campo } from "@/components/admin/campos"
import { enviarImagem, removerEvento, salvarEvento, type DadosEvento } from "@/app/admin/actions"
import { projetos } from "@/content/site"
import { CartaoEvento } from "@/components/sections/cartao-evento"
import { diaCurto } from "@/lib/formato"
import { cn } from "@/lib/utils"
import type { Evento, Usuario } from "@/server/esquemas"

const vazio: DadosEvento = {
  titulo: "",
  data: "",
  local: "",
  fotoUrl: "",
  fotoAlt: "",
  projetoSlug: "",
  publicado: true,
}

/** Galeria de eventos da página inicial. Só aparecem no site os publicados e com foto. */
export function Eventos({ eu, lista }: { eu: Usuario; lista: Evento[] }) {
  const [editando, setEditando] = useState<string | null>(null)
  const [form, setForm] = useState<DadosEvento>(vazio)
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const [pendente, iniciar] = useTransition()
  const [enviandoFoto, iniciarFoto] = useTransition()
  const arquivo = useRef<HTMLInputElement>(null)

  const muda = (parcial: Partial<DadosEvento>) => setForm((f) => ({ ...f, ...parcial }))

  function editar(e: Evento) {
    setEditando(e.id)
    setForm({
      titulo: e.titulo,
      data: e.data,
      local: e.local ?? "",
      fotoUrl: e.fotoUrl ?? "",
      fotoAlt: e.fotoAlt ?? "",
      projetoSlug: e.projetoSlug ?? "",
      publicado: e.publicado,
    })
    setAviso(null)
  }

  function limpar() {
    setEditando(null)
    setForm(vazio)
  }

  function escolherFoto(ev: React.ChangeEvent<HTMLInputElement>) {
    const f = ev.target.files?.[0]
    if (!f) return
    const dados = new FormData()
    dados.append("arquivo", f)
    iniciarFoto(async () => {
      const r = await enviarImagem(dados)
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      muda({ fotoUrl: r.dados })
      setAviso(null)
    })
    ev.target.value = ""
  }

  function salvar(ev: React.FormEvent) {
    ev.preventDefault()
    iniciar(async () => {
      const r = await salvarEvento(editando, form)
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      setAviso({
        tipo: "ok",
        texto:
          form.publicado && form.fotoUrl ? "Evento salvo e visível na galeria." : "Evento salvo (fora da galeria).",
      })
      limpar()
    })
  }

  function remover(e: Evento) {
    if (!confirm(`Remover o evento "${e.titulo}"?`)) return
    iniciar(async () => {
      const r = await removerEvento(e.id)
      if (!r.ok) setAviso({ tipo: "erro", texto: r.erro })
      else if (editando === e.id) limpar()
    })
  }

  const podeMexer = (e: Evento) => eu.papel === "ADMIN" || e.registradoPor === eu.id

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <form onSubmit={salvar} className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold">{editando ? "Editar evento" : "Novo evento"}</h2>
        <Campo
          id="ev-titulo"
          rotulo="Título"
          value={form.titulo}
          onChange={(e) => muda({ titulo: e.target.value })}
          required
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Campo
            id="ev-data"
            rotulo="Data"
            type="date"
            value={form.data}
            onChange={(e) => muda({ data: e.target.value })}
            required
          />
          <Campo
            id="ev-local"
            rotulo="Local"
            placeholder="Ex.: Online, Auditório da Fametro"
            value={form.local}
            onChange={(e) => muda({ local: e.target.value })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="ev-projeto">Projeto ligado (opcional)</Label>
          <select
            id="ev-projeto"
            value={form.projetoSlug}
            onChange={(e) => muda({ projetoSlug: e.target.value })}
            className={cn(campo, "rounded-md border border-input px-3 text-sm")}
          >
            <option value="">Nenhum</option>
            {projetos.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.nome}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-sm font-medium">Foto</legend>
          <div className="flex items-center gap-4">
            <div className="relative aspect-[16/10] w-40 shrink-0 overflow-hidden rounded-xl border bg-noite/60">
              {form.fotoUrl ? (
                <Image src={form.fotoUrl} alt="" fill sizes="160px" className="object-cover" />
              ) : (
                <span className="grid h-full place-items-center text-xs text-muted-foreground">Sem foto</span>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <input
                ref={arquivo}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={escolherFoto}
                className="sr-only"
                id="ev-arquivo"
              />
              <Button
                type="button"
                variant="outline"
                disabled={enviandoFoto}
                onClick={() => arquivo.current?.click()}
                className="rounded-full bg-transparent"
              >
                <ImageUp aria-hidden="true" />
                {enviandoFoto ? "Enviando..." : form.fotoUrl ? "Trocar foto" : "Enviar foto"}
              </Button>
              <p className="text-xs text-muted-foreground">PNG, JPEG, WebP ou GIF até 5 MB.</p>
            </div>
          </div>
          {form.fotoUrl && (
            <Campo
              id="ev-alt"
              rotulo="Descreva a foto em uma frase"
              placeholder="Ex.: Equipe com o troféu de 2º lugar no Desafio Bemol"
              value={form.fotoAlt}
              onChange={(e) => muda({ fotoAlt: e.target.value })}
              required
            />
          )}
        </fieldset>

        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={form.publicado}
            onChange={(e) => muda({ publicado: e.target.checked })}
            className="size-4 accent-musgo"
          />
          Mostrar na galeria da página inicial
        </label>

        {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
        <div className="flex gap-3">
          <Button type="submit" disabled={pendente || enviandoFoto} className="h-11 rounded-full px-6">
            {pendente ? "Salvando..." : editando ? "Salvar alterações" : "Criar evento"}
          </Button>
          {editando && (
            <Button type="button" variant="outline" onClick={limpar} className="h-11 rounded-full bg-transparent">
              Cancelar
            </Button>
          )}
        </div>
      </form>

      <div className="flex flex-col gap-10">
        <section aria-label="Prévia na galeria" className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            Prévia na galeria{" "}
            {!form.publicado ? "(oculto: não vai aparecer)" : !form.fotoUrl ? "(sem foto: não vai aparecer)" : ""}
          </p>
          <div className={cn(!(form.publicado && form.fotoUrl) && "opacity-50")}>
            <CartaoEvento
              evento={{
                titulo: form.titulo || "Título do evento",
                quando: form.data ? diaCurto(form.data) : "data",
                onde: form.local,
                foto: { src: form.fotoUrl, alt: form.fotoAlt },
              }}
            />
          </div>
        </section>
        <section aria-labelledby="ev-lista" className="flex flex-col gap-4">
          <h2 id="ev-lista" className="text-2xl font-semibold">
            Eventos
          </h2>
          {lista.length === 0 ? (
            <p className="text-muted-foreground">
              Nenhum evento cadastrado. Enquanto isso, a galeria mostra os eventos que já estavam no site.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {lista.map((e) => (
                <li key={e.id} className="flex items-center gap-4 rounded-2xl border p-3">
                  <div className="relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg bg-noite/60">
                    {e.fotoUrl && <Image src={e.fotoUrl} alt="" fill sizes="96px" className="object-cover" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{e.titulo}</p>
                    <p className="text-sm text-muted-foreground">
                      {diaCurto(e.data)}
                      {e.local && ` · ${e.local}`}
                      {!e.publicado ? " · oculto" : !e.fotoUrl ? " · sem foto, fora da galeria" : ""}
                    </p>
                  </div>
                  {podeMexer(e) && (
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => editar(e)}>
                        Editar
                      </Button>
                      <Button variant="ghost" size="sm" disabled={pendente} onClick={() => remover(e)}>
                        Remover
                      </Button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

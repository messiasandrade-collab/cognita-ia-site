"use client"

import { useRef, useState, useTransition } from "react"
import { ImageUp, Plus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Aviso, Campo, CampoData, CampoSelecao } from "@/components/admin/campos"
import { TabelaDados, type Coluna } from "@/components/admin/tabela-dados"
import { Miniatura } from "@/components/admin/miniatura"
import { criarRascunhoProjeto, enviarImagem, removerEvento, salvarEvento, type DadosEvento } from "@/app/admin/actions"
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

type Aviso = { tipo: "erro" | "ok"; texto: string } | null
type Opcao = { valor: string; rotulo: string }

const NOVO = "__novo__"

/** Galeria de eventos da página inicial: tabela para achar e organizar, painel lateral para criar e editar. */
export function Eventos({ eu, lista, projetos }: { eu: Usuario; lista: Evento[]; projetos: Opcao[] }) {
  const [aberto, setAberto] = useState(false)
  const [editando, setEditando] = useState<string | null>(null)
  const [form, setForm] = useState<DadosEvento>(vazio)
  const [aviso, setAviso] = useState<Aviso>(null)
  const [avisoLista, setAvisoLista] = useState<Aviso>(null)
  const [pendente, iniciar] = useTransition()
  const [enviandoFoto, iniciarFoto] = useTransition()
  const arquivo = useRef<HTMLInputElement>(null)
  const [criados, setCriados] = useState<Opcao[]>([])
  const [novoProjeto, setNovoProjeto] = useState<string | null>(null)
  const [criandoProjeto, iniciarProjeto] = useTransition()
  const opcoesProjeto = [
    { valor: "", rotulo: "Nenhum" },
    ...projetos,
    ...criados,
    { valor: NOVO, rotulo: "+ Criar novo projeto" },
  ]

  function escolherProjeto(valor: string) {
    if (valor === NOVO) return setNovoProjeto("")
    setNovoProjeto(null)
    muda({ projetoSlug: valor })
  }

  function criarProjeto() {
    const nome = novoProjeto?.trim()
    if (!nome) return
    iniciarProjeto(async () => {
      const r = await criarRascunhoProjeto(nome)
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      setCriados((c) => [...c, { valor: r.dados.slug, rotulo: `${r.dados.nome} (rascunho)` }])
      muda({ projetoSlug: r.dados.slug })
      setNovoProjeto(null)
      setAviso({ tipo: "ok", texto: "Projeto criado como rascunho. Complete-o em Projetos para aparecer na vitrine." })
    })
  }

  const muda = (parcial: Partial<DadosEvento>) => setForm((f) => ({ ...f, ...parcial }))
  const podeMexer = (e: Evento) => eu.papel === "ADMIN" || e.registradoPor === eu.id

  function novo() {
    setEditando(null)
    setForm(vazio)
    setNovoProjeto(null)
    setAviso(null)
    setAberto(true)
  }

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
    setNovoProjeto(null)
    setAviso(null)
    setAberto(true)
  }

  function escolherFoto(ev: React.ChangeEvent<HTMLInputElement>) {
    const f = ev.target.files?.[0]
    ev.target.value = ""
    if (!f) return
    const dados = new FormData()
    dados.append("arquivo", f)
    iniciarFoto(async () => {
      const r = await enviarImagem(dados)
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      muda({ fotoUrl: r.dados })
      setAviso(null)
    })
  }

  function salvar(ev: React.FormEvent) {
    ev.preventDefault()
    iniciar(async () => {
      const r = await salvarEvento(editando, form)
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      setAberto(false)
      setAvisoLista({
        tipo: "ok",
        texto:
          form.publicado && form.fotoUrl ? "Evento salvo e visível na galeria." : "Evento salvo (fora da galeria).",
      })
    })
  }

  function remover(e: Evento) {
    if (!confirm(`Remover o evento "${e.titulo}"?`)) return
    iniciar(async () => {
      const r = await removerEvento(e.id)
      setAvisoLista(r.ok ? { tipo: "ok", texto: "Evento removido." } : { tipo: "erro", texto: r.erro })
    })
  }

  const colunas: Coluna<Evento>[] = [
    {
      titulo: "Evento",
      ordenar: (e) => e.titulo,
      celula: (e) => (
        <div className="flex items-center gap-3">
          <Miniatura src={e.fotoUrl} className="w-20" />
          <div className="min-w-0">
            <p className="truncate font-medium">{e.titulo}</p>
            {e.local && <p className="truncate text-sm text-muted-foreground">{e.local}</p>}
          </div>
        </div>
      ),
    },
    {
      titulo: "Data",
      className: "w-36",
      ordenar: (e) => e.data,
      celula: (e) => <span className="font-mono text-xs">{diaCurto(e.data)}</span>,
    },
    {
      titulo: "Na galeria",
      className: "w-40",
      ordenar: (e) => (e.publicado && e.fotoUrl ? 0 : 1),
      celula: (e) =>
        e.publicado && e.fotoUrl ? (
          <Badge>Publicado</Badge>
        ) : (
          <Badge variant="secondary">{e.publicado ? "Sem foto" : "Oculto"}</Badge>
        ),
    },
    {
      titulo: "Ações",
      className: "w-44 text-right",
      celula: (e) =>
        podeMexer(e) && (
          <div className="flex justify-end gap-1">
            <Button variant="ghost" size="sm" onClick={() => editar(e)}>
              Editar
            </Button>
            <Button variant="ghost" size="sm" disabled={pendente} onClick={() => remover(e)}>
              Remover
            </Button>
          </div>
        ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      {avisoLista && <Aviso tipo={avisoLista.tipo}>{avisoLista.texto}</Aviso>}
      <TabelaDados
        linhas={lista}
        colunas={colunas}
        chave={(e) => e.id}
        textoBusca={(e) => `${e.titulo} ${e.local ?? ""} ${diaCurto(e.data)}`}
        rotuloBusca="Buscar por título, local ou data"
        vazio="Nenhum evento cadastrado. Enquanto isso, a galeria mostra os eventos que já estavam no site."
        acoes={
          <Button className="h-10 rounded-full" onClick={novo}>
            <Plus data-icon="inline-start" />
            Novo evento
          </Button>
        }
      />

      <Sheet open={aberto} onOpenChange={setAberto}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
          <SheetHeader>
            <SheetTitle>{editando ? "Editar evento" : "Novo evento"}</SheetTitle>
            <SheetDescription>Só aparecem na galeria os eventos publicados e com foto.</SheetDescription>
          </SheetHeader>
          <form onSubmit={salvar} className="flex flex-col gap-5 px-4 pb-8">
            <Campo
              id="ev-titulo"
              rotulo="Título"
              value={form.titulo}
              onChange={(e) => muda({ titulo: e.target.value })}
              required
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <CampoData id="ev-data" rotulo="Data" valor={form.data} aoMudar={(data) => muda({ data })} obrigatorio />
              <Campo
                id="ev-local"
                rotulo="Local"
                placeholder="Ex.: Online, Auditório da Fametro"
                value={form.local}
                onChange={(e) => muda({ local: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-3">
              <CampoSelecao
                id="ev-projeto"
                rotulo="Projeto ligado (opcional)"
                valor={novoProjeto !== null ? NOVO : form.projetoSlug}
                aoMudar={escolherProjeto}
                opcoes={opcoesProjeto}
              />
              {novoProjeto !== null && (
                <div className="flex items-end gap-2">
                  <Campo
                    id="ev-novo-projeto"
                    rotulo="Nome do novo projeto"
                    placeholder="Ex.: Mapa de queimadas"
                    value={novoProjeto}
                    onChange={(e) => setNovoProjeto(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        criarProjeto()
                      }
                    }}
                    className="flex-1"
                    autoFocus
                  />
                  <Button
                    type="button"
                    disabled={criandoProjeto || !novoProjeto.trim()}
                    onClick={criarProjeto}
                    className="h-10 rounded-full"
                  >
                    {criandoProjeto ? "Criando..." : "Criar"}
                  </Button>
                  <Button type="button" variant="ghost" onClick={() => setNovoProjeto(null)} className="h-10">
                    Cancelar
                  </Button>
                </div>
              )}
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-2 text-sm font-medium">Foto</legend>
              <div className="flex items-center gap-4">
                <Miniatura src={form.fotoUrl || null} className="w-40" />
                <div className="flex flex-col gap-2">
                  <input
                    ref={arquivo}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    onChange={escolherFoto}
                    className="sr-only"
                    aria-label="Escolher foto do evento"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    disabled={enviandoFoto}
                    onClick={() => arquivo.current?.click()}
                    className="rounded-full bg-transparent"
                  >
                    <ImageUp data-icon="inline-start" />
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
            <div className="flex items-center gap-3">
              <Switch id="ev-publicado" checked={form.publicado} onCheckedChange={(publicado) => muda({ publicado })} />
              <Label htmlFor="ev-publicado">Mostrar na galeria da página inicial</Label>
            </div>

            {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
            <div className="flex gap-3">
              <Button type="submit" disabled={pendente || enviandoFoto} className="h-11 rounded-full px-6">
                {pendente ? "Salvando..." : editando ? "Salvar alterações" : "Criar evento"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAberto(false)}
                className="h-11 rounded-full bg-transparent"
              >
                Cancelar
              </Button>
            </div>

            <section aria-label="Prévia na galeria" className="mt-4 flex flex-col gap-3 border-t pt-6">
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
          </form>
        </SheetContent>
      </Sheet>
    </div>
  )
}

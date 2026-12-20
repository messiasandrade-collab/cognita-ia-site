"use client"

import { useRef, useState, useTransition } from "react"
import { ImageUp, Plus, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Aviso, Campo, CampoSelecao, campo } from "@/components/admin/campos"
import { Miniatura } from "@/components/admin/miniatura"
import { TabelaDados, type Coluna } from "@/components/admin/tabela-dados"
import { CardProjeto } from "@/components/sections/projetos"
import { enviarImagem, removerProjeto, salvarProjeto, type DadosProjeto } from "@/app/admin/actions"
import { statusLabel, type Projeto as ProjetoSite } from "@/content/site"
import { cn } from "@/lib/utils"
import type { ProjetoApi, StatusProjetoApi, Usuario } from "@/server/esquemas"

type Form = Omit<DadosProjeto, "tags" | "sobre"> & { tags: string; sobre: string }

const vazio: Form = {
  nome: "",
  subtitulo: "",
  resumo: "",
  status: "EM_DESENVOLVIMENTO",
  area: "",
  destaque: "",
  tags: "",
  cor: "musgo",
  imagemUrl: "",
  imagemAlt: "",
  sobre: "",
  frentes: [],
  links: [],
  publicado: false,
}

const status: { valor: StatusProjetoApi; rotulo: string }[] = [
  { valor: "EM_DESENVOLVIMENTO", rotulo: statusLabel["em-desenvolvimento"] },
  { valor: "COMUNIDADE_ATIVA", rotulo: statusLabel["comunidade-ativa"] },
  { valor: "CONCLUIDO", rotulo: statusLabel.concluido },
]
const statusDoSite = {
  EM_DESENVOLVIMENTO: "em-desenvolvimento",
  COMUNIDADE_ATIVA: "comunidade-ativa",
  CONCLUIDO: "concluido",
} as const

/** Parágrafos separados por linha em branco; tags por vírgula. */
const paragrafos = (texto: string) =>
  texto
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
const lista = (texto: string) =>
  texto
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)

function paraPrevia(f: Form): ProjetoSite {
  return {
    slug: "previa",
    nome: f.nome || "Nome do projeto",
    subtitulo: f.subtitulo,
    resumo: f.resumo || "Resumo do projeto em uma ou duas frases.",
    status: statusDoSite[f.status],
    area: f.area,
    destaque: f.destaque || undefined,
    tags: lista(f.tags),
    cor: f.cor,
    imagem: { src: f.imagemUrl || "/img/floresta.svg", alt: f.imagemAlt },
    sobre: paragrafos(f.sobre),
    frentes: [],
    links: f.links.filter((l) => l.href),
  }
}

/** Vitrine de projetos: tabela para achar e organizar, painel lateral para criar e completar. */
export function ProjetosPainel({ eu, lista: projetos }: { eu: Usuario; lista: ProjetoApi[] }) {
  const [aberto, setAberto] = useState(false)
  const [editando, setEditando] = useState<string | null>(null)
  const [form, setForm] = useState<Form>(vazio)
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const [avisoLista, setAvisoLista] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const [pendente, iniciar] = useTransition()
  const [enviandoFoto, iniciarFoto] = useTransition()
  const arquivo = useRef<HTMLInputElement>(null)

  const muda = (parcial: Partial<Form>) => setForm((f) => ({ ...f, ...parcial }))
  const podeMexer = (p: ProjetoApi) => eu.papel === "ADMIN" || p.registradoPor === eu.id

  function novo() {
    setEditando(null)
    setForm(vazio)
    setAviso(null)
    setAberto(true)
  }

  function editar(p: ProjetoApi) {
    setEditando(p.id)
    setForm({
      nome: p.nome,
      subtitulo: p.subtitulo ?? "",
      resumo: p.resumo ?? "",
      status: p.status,
      area: p.area ?? "",
      destaque: p.destaque ?? "",
      tags: p.tags.join(", "),
      cor: p.cor,
      imagemUrl: p.imagemUrl ?? "",
      imagemAlt: p.imagemAlt ?? "",
      sobre: p.sobre.join("\n\n"),
      frentes: p.frentes.map((f) => ({ titulo: f.titulo, texto: f.texto ?? "" })),
      links: p.links,
      publicado: p.publicado,
    })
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
      muda({ imagemUrl: r.dados })
      setAviso(null)
    })
  }

  function salvar(ev: React.FormEvent) {
    ev.preventDefault()
    iniciar(async () => {
      const r = await salvarProjeto(editando, {
        ...form,
        tags: lista(form.tags),
        sobre: paragrafos(form.sobre),
        frentes: form.frentes.filter((f) => f.titulo.trim()),
        links: form.links.filter((l) => l.href.trim()),
      })
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      setAberto(false)
      setAvisoLista({
        tipo: "ok",
        texto: form.publicado ? "Projeto salvo e visível na vitrine." : "Projeto salvo como rascunho.",
      })
    })
  }

  function remover(p: ProjetoApi) {
    if (!confirm(`Remover o projeto "${p.nome}"? Eventos ligados a ele ficam sem projeto.`)) return
    iniciar(async () => {
      const r = await removerProjeto(p.id)
      setAvisoLista(r.ok ? { tipo: "ok", texto: "Projeto removido." } : { tipo: "erro", texto: r.erro })
    })
  }

  const colunas: Coluna<ProjetoApi>[] = [
    {
      titulo: "Projeto",
      ordenar: (p) => p.nome,
      celula: (p) => (
        <div className="flex items-center gap-3">
          <Miniatura src={p.imagemUrl} className="w-20" />
          <div className="min-w-0">
            <p className="truncate font-medium">{p.nome}</p>
            <p className="truncate text-sm text-muted-foreground">{p.subtitulo || `/projetos/${p.slug}`}</p>
          </div>
        </div>
      ),
    },
    {
      titulo: "Status",
      className: "w-44",
      ordenar: (p) => p.status,
      celula: (p) => <span className="text-sm">{statusLabel[statusDoSite[p.status]]}</span>,
    },
    {
      titulo: "Na vitrine",
      className: "w-32",
      ordenar: (p) => (p.publicado ? 0 : 1),
      celula: (p) => (p.publicado ? <Badge>Publicado</Badge> : <Badge variant="secondary">Rascunho</Badge>),
    },
    {
      titulo: "Ações",
      className: "w-44 text-right",
      celula: (p) =>
        podeMexer(p) && (
          <div className="flex justify-end gap-1">
            <Button variant="ghost" size="sm" onClick={() => editar(p)}>
              Editar
            </Button>
            <Button variant="ghost" size="sm" disabled={pendente} onClick={() => remover(p)}>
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
        linhas={projetos}
        colunas={colunas}
        chave={(p) => p.id}
        textoBusca={(p) => `${p.nome} ${p.subtitulo ?? ""} ${p.area ?? ""} ${p.tags.join(" ")}`}
        rotuloBusca="Buscar por nome, área ou tag"
        vazio="Nenhum projeto cadastrado pelo painel. A vitrine mostra os projetos que já estavam no site."
        acoes={
          <Button className="h-10 rounded-full" onClick={novo}>
            <Plus data-icon="inline-start" />
            Novo projeto
          </Button>
        }
      />

      <Sheet open={aberto} onOpenChange={setAberto}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-2xl">
          <SheetHeader>
            <SheetTitle>{editando ? "Editar projeto" : "Novo projeto"}</SheetTitle>
            <SheetDescription>Só aparecem na vitrine os projetos publicados.</SheetDescription>
          </SheetHeader>
          <form onSubmit={salvar} className="flex flex-col gap-5 px-4 pb-8">
            <Campo
              id="pj-nome"
              rotulo="Nome"
              value={form.nome}
              onChange={(e) => muda({ nome: e.target.value })}
              required
            />
            <Campo
              id="pj-subtitulo"
              rotulo="Subtítulo"
              placeholder="Ex.: Guardião da floresta"
              value={form.subtitulo}
              onChange={(e) => muda({ subtitulo: e.target.value })}
            />
            <div className="flex flex-col gap-2">
              <Label htmlFor="pj-resumo">Resumo (aparece no card da vitrine)</Label>
              <Textarea
                id="pj-resumo"
                rows={3}
                value={form.resumo}
                onChange={(e) => muda({ resumo: e.target.value })}
                className="bg-noite/60"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <CampoSelecao
                id="pj-status"
                rotulo="Status"
                valor={form.status}
                aoMudar={(v) => muda({ status: v as StatusProjetoApi })}
                opcoes={status}
              />
              <CampoSelecao
                id="pj-cor"
                rotulo="Cor de acento"
                valor={form.cor}
                aoMudar={(v) => muda({ cor: v as Form["cor"] })}
                opcoes={[
                  { valor: "musgo", rotulo: "Musgo (verde)" },
                  { valor: "igarape", rotulo: "Igarapé (azul-esverdeado)" },
                  { valor: "tucuma", rotulo: "Tucumã (amarelo)" },
                ]}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Campo
                id="pj-area"
                rotulo="Área"
                placeholder="Ex.: IA ambiental"
                value={form.area}
                onChange={(e) => muda({ area: e.target.value })}
              />
              <Campo
                id="pj-destaque"
                rotulo="Destaque (opcional)"
                placeholder="Ex.: 2º lugar no Desafio Bemol"
                value={form.destaque}
                onChange={(e) => muda({ destaque: e.target.value })}
              />
            </div>
            <Campo
              id="pj-tags"
              rotulo="Tags, separadas por vírgula"
              placeholder="Satélites, IA no navegador"
              value={form.tags}
              onChange={(e) => muda({ tags: e.target.value })}
            />

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-2 text-sm font-medium">Imagem</legend>
              <div className="flex items-center gap-4">
                <Miniatura src={form.imagemUrl || null} className="w-40" />
                <div className="flex flex-col gap-2">
                  <input
                    ref={arquivo}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    onChange={escolherFoto}
                    className="sr-only"
                    aria-label="Escolher imagem do projeto"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    disabled={enviandoFoto}
                    onClick={() => arquivo.current?.click()}
                    className="rounded-full bg-transparent"
                  >
                    <ImageUp data-icon="inline-start" />
                    {enviandoFoto ? "Enviando..." : form.imagemUrl ? "Trocar imagem" : "Enviar imagem"}
                  </Button>
                  <p className="text-xs text-muted-foreground">PNG, JPEG, WebP ou GIF até 5 MB.</p>
                </div>
              </div>
              {form.imagemUrl && (
                <Campo
                  id="pj-alt"
                  rotulo="Descreva a imagem em uma frase"
                  value={form.imagemAlt}
                  onChange={(e) => muda({ imagemAlt: e.target.value })}
                  required
                />
              )}
            </fieldset>

            <div className="flex flex-col gap-2">
              <Label htmlFor="pj-sobre">Sobre o projeto (página do projeto)</Label>
              <Textarea
                id="pj-sobre"
                rows={6}
                value={form.sobre}
                onChange={(e) => muda({ sobre: e.target.value })}
                className="min-h-36 bg-noite/60"
              />
              <p className="text-xs text-muted-foreground">Separe os parágrafos com uma linha em branco.</p>
            </div>

            <ListaEditavel
              titulo="Frentes de trabalho"
              rotuloA="Título"
              rotuloB="Descrição"
              itens={form.frentes.map((f) => [f.titulo, f.texto])}
              aoMudar={(itens) => muda({ frentes: itens.map(([titulo, texto]) => ({ titulo, texto })) })}
            />
            <ListaEditavel
              titulo="Links"
              rotuloA="Texto do link"
              rotuloB="https://"
              itens={form.links.map((l) => [l.rotulo, l.href])}
              aoMudar={(itens) => muda({ links: itens.map(([rotulo, href]) => ({ rotulo, href })) })}
            />

            <div className="flex items-center gap-3">
              <Switch id="pj-publicado" checked={form.publicado} onCheckedChange={(publicado) => muda({ publicado })} />
              <Label htmlFor="pj-publicado">Mostrar na vitrine do site</Label>
            </div>

            {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
            <div className="flex gap-3">
              <Button type="submit" disabled={pendente || enviandoFoto} className="h-11 rounded-full px-6">
                {pendente ? "Salvando..." : editando ? "Salvar alterações" : "Criar projeto"}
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

            <section aria-label="Prévia na vitrine" className="mt-4 flex flex-col gap-3 border-t pt-6">
              <p className="text-sm text-muted-foreground">
                Prévia na vitrine {!form.publicado && "(rascunho: não vai aparecer)"}
              </p>
              <div className={cn("pointer-events-none grid", !form.publicado && "opacity-60")}>
                <CardProjeto projeto={paraPrevia(form)} grande={false} />
              </div>
            </section>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  )
}

/** Lista de pares (título/descrição, texto/link) com adicionar e remover. */
function ListaEditavel({
  titulo,
  rotuloA,
  rotuloB,
  itens,
  aoMudar,
}: {
  titulo: string
  rotuloA: string
  rotuloB: string
  itens: [string, string][]
  aoMudar: (itens: [string, string][]) => void
}) {
  const troca = (i: number, j: 0 | 1, v: string) =>
    aoMudar(itens.map((par, k) => (k === i ? (j === 0 ? [v, par[1]] : [par[0], v]) : par)))
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-2 text-sm font-medium">{titulo}</legend>
      {itens.map(([a, b], i) => (
        <div key={i} className="flex items-start gap-2">
          <Input
            aria-label={`${rotuloA} ${i + 1}`}
            placeholder={rotuloA}
            value={a}
            onChange={(e) => troca(i, 0, e.target.value)}
            className={cn(campo, "w-2/5")}
          />
          <Input
            aria-label={`${rotuloB} ${i + 1}`}
            placeholder={rotuloB}
            value={b}
            onChange={(e) => troca(i, 1, e.target.value)}
            className={cn(campo, "flex-1")}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Remover ${titulo.toLowerCase()} ${i + 1}`}
            onClick={() => aoMudar(itens.filter((_, k) => k !== i))}
          >
            <Trash2 />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start rounded-full bg-transparent"
        onClick={() => aoMudar([...itens, ["", ""]])}
      >
        <Plus data-icon="inline-start" />
        Adicionar
      </Button>
    </fieldset>
  )
}

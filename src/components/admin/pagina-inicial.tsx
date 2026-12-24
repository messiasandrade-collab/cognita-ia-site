"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Aviso } from "@/components/admin/campos"
import { DescricaoHero, TextoChamada, TituloHero } from "@/components/sections/textos-home"
import { salvarTextosPagina } from "@/app/admin/actions"
import { comPadrao, LIMITES, textosPadrao, type ChaveTexto, type Textos } from "@/lib/pagina-inicial"
import { cn } from "@/lib/utils"

const campos: { chave: ChaveTexto; rotulo: string; dica?: string; linhas: number }[] = [
  { chave: "hero.titulo", rotulo: "Título do topo", dica: "Quebre a linha com Enter.", linhas: 2 },
  { chave: "hero.frase", rotulo: "Frase antes da palavra que troca", linhas: 1 },
  { chave: "hero.destinos", rotulo: "Palavras que trocam sozinhas", dica: "Separe por vírgula.", linhas: 1 },
  { chave: "hero.descricao", rotulo: "Descrição do topo", linhas: 3 },
  { chave: "chamada.titulo", rotulo: "Título da chamada final", linhas: 2 },
  { chave: "chamada.texto", rotulo: "Texto da chamada final", linhas: 2 },
]

/** Edição dos textos da home com prévia ao vivo. Campo vazio volta ao texto padrão do site. */
export function PaginaInicial({ personalizados }: { personalizados: Record<string, string> }) {
  const [salvos, setSalvos] = useState<Textos>(() => comPadrao(personalizados))
  const [textos, setTextos] = useState<Textos>(salvos)
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const [pendente, iniciar] = useTransition()

  const mudou = campos.some(({ chave }) => textos[chave] !== salvos[chave])
  const passou = campos.find(({ chave }) => textos[chave].length > LIMITES[chave])

  function salvar(e: React.FormEvent) {
    e.preventDefault()
    iniciar(async () => {
      // Igual ao padrão = sem personalização (string vazia apaga no banco).
      const envio = Object.fromEntries(
        campos.map(({ chave }) => [chave, textos[chave].trim() === textosPadrao[chave] ? "" : textos[chave]]),
      )
      const r = await salvarTextosPagina(envio)
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      const atualizados = comPadrao(r.dados)
      setSalvos(atualizados)
      setTextos(atualizados)
      setAviso({ tipo: "ok", texto: "Página inicial atualizada. O site já mostra os textos novos." })
    })
  }

  return (
    <div className="grid gap-10 xl:grid-cols-[1fr_1.3fr]">
      <form onSubmit={salvar} className="flex flex-col gap-5">
        {campos.map(({ chave, rotulo, dica, linhas }) => {
          const tamanho = textos[chave].length
          const excede = tamanho > LIMITES[chave]
          return (
            <div key={chave} className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3">
                <Label htmlFor={chave}>{rotulo}</Label>
                <span className={cn("text-xs tabular-nums", excede ? "text-destructive" : "text-muted-foreground")}>
                  {tamanho}/{LIMITES[chave]}
                </span>
              </div>
              <Textarea
                id={chave}
                rows={linhas}
                value={textos[chave]}
                aria-invalid={excede}
                onChange={(e) => setTextos((t) => ({ ...t, [chave]: e.target.value }))}
                className="min-h-0 bg-noite/60"
              />
              <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                <span>{dica}</span>
                {textos[chave] !== textosPadrao[chave] && (
                  <button
                    type="button"
                    onClick={() => setTextos((t) => ({ ...t, [chave]: textosPadrao[chave] }))}
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    Voltar ao padrão
                  </button>
                )}
              </div>
            </div>
          )
        })}
        {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
        <div className="flex gap-3">
          <Button type="submit" disabled={!mudou || Boolean(passou) || pendente} className="h-11 rounded-full px-6">
            {pendente ? "Publicando..." : "Publicar na página inicial"}
          </Button>
          {mudou && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setTextos(salvos)}
              className="h-11 rounded-full bg-transparent"
            >
              Desfazer
            </Button>
          )}
        </div>
      </form>

      <section aria-label="Prévia da página inicial" className="flex flex-col gap-3 xl:sticky xl:top-24 xl:self-start">
        <p className="text-sm text-muted-foreground">Prévia {mudou ? "(ainda não publicada)" : "(igual ao site)"}</p>
        <div className="overflow-hidden rounded-3xl border bg-background">
          <div className="origin-top-left scale-[0.62] p-10" style={{ width: "161%" }}>
            <TituloHero textos={textos} />
            <div className="mt-10">
              <DescricaoHero textos={textos} />
            </div>
          </div>
          <div className="-mt-40 border-t px-6 py-10 text-center">
            <div className="origin-top scale-[0.62]">
              <TextoChamada textos={textos} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

"use client"

import { useState, useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/content/site"
import { cn } from "@/lib/utils"
import { registrarEnvio } from "@/app/enviar/actions"

const tipos = [
  { valor: "ideia", rotulo: "Ideia", dica: "Ainda no papel" },
  { valor: "projeto", rotulo: "Projeto", dica: "Já está em andamento" },
  { valor: "parceria", rotulo: "Proposta de parceria", dica: "Empresa ou instituição" },
] as const

const estagios = ["Só a ideia", "Já pesquisei o problema", "Tenho um protótipo", "Já tem gente usando"]

type Tipo = (typeof tipos)[number]["valor"]
type Estado = "pronto" | "enviando" | "enviado" | "erro"

const campo = "h-11 bg-noite/60"

export function FormularioEnvio() {
  // /enviar?tipo=projeto ou ?tipo=parceria já abre com a opção marcada.
  const daUrl = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("tipo"),
    () => null,
  )
  const [escolha, setTipo] = useState<Tipo | null>(null)
  const tipo: Tipo = escolha ?? (daUrl === "projeto" || daUrl === "parceria" ? daUrl : "ideia")
  const [estado, setEstado] = useState<Estado>("pronto")

  const parceria = tipo === "parceria"

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const rotulo = tipos.find((t) => t.valor === tipo)?.rotulo
    setEstado("enviando")
    // Dois destinos independentes: o back-office (curadoria) e o e-mail do laboratório.
    // Só mostra erro se os dois falharem; se um chegar, a equipe já recebeu.
    const [noPainel, porEmail] = await Promise.allSettled([
      registrarEnvio({
        tipo,
        nome: dados.nome,
        email: dados.email,
        vinculo: dados.vinculo,
        titulo: dados.titulo,
        descricao: dados.descricao,
        estagio: dados.estagio,
        link: dados.links,
        _honey: dados._honey,
      }).then((r) => r.ok),
      fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...dados,
          tipo: rotulo,
          _subject: `[Cognita Labs] ${rotulo}: ${dados.titulo}`,
          _replyto: dados.email,
          _template: "table",
        }),
      }).then(async (r) => r.ok && (await r.json().catch(() => ({}))).success !== "false"),
    ])
    const chegou = [noPainel, porEmail].some((r) => r.status === "fulfilled" && r.value)
    setEstado(chegou ? "enviado" : "erro")
  }

  if (estado === "enviado") {
    return (
      <div role="status" className="rounded-3xl border border-igarape/40 bg-igarape/5 p-10">
        <h2 className="text-3xl font-semibold">Recebemos seu envio.</h2>
        <p className="mt-3 max-w-lg text-muted-foreground">
          A equipe do laboratório vai ler e responder no e-mail que você informou.
        </p>
        <Button
          variant="outline"
          className="mt-8 h-11 rounded-full bg-transparent px-5"
          onClick={() => setEstado("pronto")}
        >
          Enviar outra
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-8">
      <fieldset>
        <legend className="mb-3 text-sm font-medium">O que você quer enviar?</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {tipos.map((t) => (
            <label
              key={t.valor}
              className={cn(
                "cursor-pointer rounded-2xl border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-musgo",
                tipo === t.valor ? "border-musgo bg-musgo/10" : "hover:border-papel/30",
              )}
            >
              <input
                type="radio"
                name="tipo_opcao"
                value={t.valor}
                checked={tipo === t.valor}
                onChange={() => setTipo(t.valor)}
                className="sr-only"
              />
              <span className="block font-heading text-lg font-semibold">{t.rotulo}</span>
              <span className="text-sm text-muted-foreground">{t.dica}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="nome">Seu nome</Label>
          <Input id="nome" name="nome" required autoComplete="name" className={campo} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="voce@email.com"
            className={campo}
          />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="vinculo">{parceria ? "Empresa ou instituição" : "Curso e período"}</Label>
          <Input
            id="vinculo"
            name="vinculo"
            placeholder={parceria ? "Ex.: Empresa X, área de inovação" : "Ex.: Engenharia de Software, 5º período"}
            className={campo}
          />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="titulo">{parceria ? "Título da proposta" : "Nome da ideia ou do projeto"}</Label>
          <Input id="titulo" name="titulo" required className={campo} />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="descricao">
            {parceria ? "Que problema ou desafio vocês querem propor?" : "Qual problema ela resolve e para quem?"}
          </Label>
          <Textarea id="descricao" name="descricao" required rows={6} className="bg-noite/60" />
        </div>
        {!parceria && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="estagio">Em que ponto está?</Label>
            <select
              id="estagio"
              name="estagio"
              className="h-11 rounded-md border border-input bg-noite/60 px-3 text-sm"
              defaultValue={tipo === "projeto" ? estagios[2] : estagios[0]}
            >
              {estagios.map((e) => (
                <option key={e}>{e}</option>
              ))}
            </select>
          </div>
        )}
        <div className={cn("flex flex-col gap-2", parceria && "sm:col-span-2")}>
          <Label htmlFor="links">Link (opcional)</Label>
          <Input id="links" name="links" type="url" placeholder="https://" className={campo} />
        </div>
      </div>

      {/* Armadilha para robôs: pessoas não veem este campo. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {estado === "erro" && (
        <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
          Não foi possível enviar. Confira sua conexão e tente de novo, ou escreva direto para{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-3">
        <Button type="submit" disabled={estado === "enviando"} className="h-12 self-start rounded-full px-7 text-base">
          {estado === "enviando" ? "Enviando..." : parceria ? "Enviar proposta" : "Enviar para o laboratório"}
        </Button>
        <p className="max-w-lg text-sm text-muted-foreground">
          Seu nome e e-mail ficam guardados com a equipe do laboratório só para responder a este envio.
        </p>
      </div>
    </form>
  )
}

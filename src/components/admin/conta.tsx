"use client"

import { useRef, useState, useTransition } from "react"
import { ImageUp } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Aviso, Campo } from "@/components/admin/campos"
import { iniciais } from "@/components/admin/menu-lateral"
import { enviarImagem, trocarFoto, trocarSenha } from "@/app/admin/actions"
import type { Usuario } from "@/server/esquemas"

export function Conta({ eu, avatar }: { eu: Usuario; avatar: string }) {
  return (
    <div className="grid max-w-3xl gap-12 md:grid-cols-2">
      <SuaFoto eu={eu} avatar={avatar} />
      <TrocarSenha />
    </div>
  )
}

/** Foto enviada pela pessoa (ImgBB). Sem ela, vale o Gravatar do e-mail; sem Gravatar, as iniciais. */
function SuaFoto({ eu, avatar }: { eu: Usuario; avatar: string }) {
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const [pendente, iniciar] = useTransition()
  const arquivo = useRef<HTMLInputElement>(null)

  function escolher(ev: React.ChangeEvent<HTMLInputElement>) {
    const f = ev.target.files?.[0]
    ev.target.value = ""
    if (!f) return
    const dados = new FormData()
    dados.append("arquivo", f)
    iniciar(async () => {
      const enviada = await enviarImagem(dados)
      if (!enviada.ok) return setAviso({ tipo: "erro", texto: enviada.erro })
      const r = await trocarFoto(enviada.dados)
      setAviso(r.ok ? { tipo: "ok", texto: "Foto atualizada." } : { tipo: "erro", texto: r.erro })
    })
  }

  function remover() {
    iniciar(async () => {
      const r = await trocarFoto("")
      setAviso(
        r.ok ? { tipo: "ok", texto: "Foto removida. Vale a do Gravatar, se houver." } : { tipo: "erro", texto: r.erro },
      )
    })
  }

  return (
    <section className="flex flex-col gap-5" aria-labelledby="sua-foto">
      <h2 id="sua-foto" className="text-2xl font-semibold">
        Sua foto
      </h2>
      <div className="flex items-center gap-5">
        <Avatar className="size-20 rounded-2xl">
          <AvatarImage src={avatar} alt={`Foto de ${eu.nome}`} className="object-cover" />
          <AvatarFallback className="rounded-2xl bg-musgo/20 text-xl font-medium">{iniciais(eu.nome)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-2">
          <input
            ref={arquivo}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={escolher}
            className="sr-only"
            aria-label="Escolher foto"
          />
          <Button
            type="button"
            variant="outline"
            disabled={pendente}
            onClick={() => arquivo.current?.click()}
            className="rounded-full bg-transparent"
          >
            <ImageUp data-icon="inline-start" />
            {pendente ? "Enviando..." : eu.fotoUrl ? "Trocar foto" : "Enviar foto"}
          </Button>
          {eu.fotoUrl && (
            <Button type="button" variant="ghost" size="sm" disabled={pendente} onClick={remover}>
              Remover foto
            </Button>
          )}
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        Sem foto enviada, usamos a do{" "}
        <a
          href="https://gravatar.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          Gravatar
        </a>{" "}
        ligada ao seu e-mail, se você tiver uma.
      </p>
      {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
    </section>
  )
}

function TrocarSenha() {
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const [pendente, iniciar] = useTransition()

  function trocar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    if (d.get("nova") !== d.get("confirmacao"))
      return setAviso({ tipo: "erro", texto: "As duas senhas não são iguais." })
    iniciar(async () => {
      const r = await trocarSenha(String(d.get("nova")))
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      f.reset()
      setAviso({ tipo: "ok", texto: "Senha alterada." })
    })
  }

  return (
    <form onSubmit={trocar} className="flex flex-col gap-5">
      <h2 className="text-2xl font-semibold">Trocar senha</h2>
      <Campo
        id="nova"
        rotulo="Nova senha (mínimo 10 caracteres)"
        type="password"
        minLength={10}
        autoComplete="new-password"
        required
      />
      <Campo
        id="confirmacao"
        rotulo="Repita a nova senha"
        type="password"
        minLength={10}
        autoComplete="new-password"
        required
      />
      {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
      <Button type="submit" disabled={pendente} className="h-11 self-start rounded-full px-5">
        Trocar senha
      </Button>
    </form>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Aviso, Campo } from "@/components/admin/campos"
import { chamar, ErroApi, type Sessao } from "@/lib/api"

export function Conta({ sessao }: { sessao: Sessao }) {
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)

  async function trocar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    if (d.get("nova") !== d.get("confirmacao")) {
      setAviso({ tipo: "erro", texto: "As duas senhas não são iguais." })
      return
    }
    try {
      await chamar("/api/auth/senha", { method: "PUT", token: sessao.token, body: JSON.stringify({ novaSenha: d.get("nova") }) })
      f.reset()
      setAviso({ tipo: "ok", texto: "Senha alterada." })
    } catch (e) {
      setAviso({ tipo: "erro", texto: e instanceof ErroApi ? e.message : "Não foi possível conectar ao servidor." })
    }
  }

  return (
    <form onSubmit={trocar} className="flex max-w-sm flex-col gap-5">
      <h2 className="text-2xl font-semibold">Trocar senha</h2>
      <Campo id="nova" rotulo="Nova senha (mínimo 10 caracteres)" type="password" minLength={10} autoComplete="new-password" required />
      <Campo id="confirmacao" rotulo="Repita a nova senha" type="password" minLength={10} autoComplete="new-password" required />
      {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
      <Button type="submit" className="h-11 self-start rounded-full px-5">
        Trocar senha
      </Button>
    </form>
  )
}

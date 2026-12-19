"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Aviso, Campo } from "@/components/admin/campos"
import { trocarSenha } from "@/app/admin/actions"

export function Conta() {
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
    <form onSubmit={trocar} className="flex max-w-sm flex-col gap-5">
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

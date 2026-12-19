"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Aviso, Campo } from "@/components/admin/campos"
import { entrar } from "@/app/admin/actions"

export function Login() {
  const [resultado, acao, enviando] = useActionState(entrar, null)

  return (
    <form action={acao} className="mx-auto flex w-full max-w-sm flex-col gap-5">
      <h1 className="text-4xl font-semibold">Painel</h1>
      <Campo id="email" rotulo="E-mail" type="email" autoComplete="username" required />
      <Campo id="senha" rotulo="Senha" type="password" autoComplete="current-password" required />
      {resultado && !resultado.ok && <Aviso tipo="erro">{resultado.erro}</Aviso>}
      <Button type="submit" disabled={enviando} className="h-11 rounded-full">
        {enviando ? "Entrando..." : "Entrar"}
      </Button>
    </form>
  )
}

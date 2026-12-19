"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Aviso, Campo } from "@/components/admin/campos"
import { chamar, ErroApi, salvarSessao, type Sessao } from "@/lib/api"

export function Login({ aoEntrar }: { aoEntrar: (s: Sessao) => void }) {
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  async function entrar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = new FormData(e.currentTarget)
    setEnviando(true)
    setErro(null)
    try {
      const s = await chamar<Sessao>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: dados.get("email"), senha: dados.get("senha") }),
      })
      salvarSessao(s)
      aoEntrar(s)
    } catch (e) {
      setErro(e instanceof ErroApi ? e.message : "Não foi possível conectar ao servidor. Tente de novo em instantes.")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={entrar} className="mx-auto flex w-full max-w-sm flex-col gap-5">
      <h1 className="text-4xl font-semibold">Painel</h1>
      <Campo id="email" rotulo="E-mail" type="email" autoComplete="username" required />
      <Campo id="senha" rotulo="Senha" type="password" autoComplete="current-password" required />
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
      <Button type="submit" disabled={enviando} className="h-11 rounded-full">
        {enviando ? "Entrando..." : "Entrar"}
      </Button>
    </form>
  )
}

"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Aviso, Campo } from "@/components/admin/campos"
import { entrar } from "@/app/admin/actions"
import { LogoMontando } from "@/components/brand/logo-montando"

export function Login() {
  const [resultado, acao, enviando] = useActionState(entrar, null)
  const erro = resultado && !resultado.ok ? resultado.erro : null

  return (
    <form action={acao} className="mx-auto flex w-full max-w-sm flex-col gap-5" aria-describedby="login-erro">
      <div className="flex flex-col gap-2">
        <LogoMontando className="mb-4 size-20 text-papel" />
        <h1 className="text-4xl font-semibold">Painel</h1>
        <p className="text-muted-foreground">Entre com o e-mail e a senha que a equipe criou para você.</p>
      </div>
      <Campo
        id="email"
        rotulo="E-mail"
        type="email"
        autoComplete="username"
        required
        defaultValue={resultado?.email}
        key={`email-${resultado?.email ?? ""}`}
      />
      <Campo
        id="senha"
        rotulo="Senha"
        type="password"
        autoComplete="current-password"
        required
        autoFocus={Boolean(erro)}
        aria-invalid={Boolean(erro)}
      />
      <div id="login-erro" aria-live="polite">
        {erro && (
          <Aviso tipo="erro" titulo="Não foi possível entrar">
            {erro}
          </Aviso>
        )}
      </div>
      <Button type="submit" disabled={enviando} className="h-11 rounded-full">
        {enviando ? "Entrando..." : "Entrar"}
      </Button>
    </form>
  )
}

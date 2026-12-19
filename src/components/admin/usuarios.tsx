"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Aviso, Campo } from "@/components/admin/campos"
import { alterarUsuario, criarUsuario } from "@/app/admin/actions"
import type { Papel, Usuario } from "@/server/esquemas"

export function Usuarios({ eu, equipe }: { eu: Usuario; equipe: Usuario[] }) {
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const [pendente, iniciar] = useTransition()

  function criar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    iniciar(async () => {
      const r = await criarUsuario({
        nome: String(d.get("nome")),
        email: String(d.get("email-novo")),
        senha: String(d.get("senha-nova")),
        papel: d.get("papel") as Papel,
      })
      if (!r.ok) return setAviso({ tipo: "erro", texto: r.erro })
      f.reset()
      setAviso({ tipo: "ok", texto: "Usuário criado. Passe o e-mail e a senha para a pessoa por um canal seguro." })
    })
  }

  function alterar(u: Usuario, mudanca: { papel: Papel } | { ativo: boolean }) {
    iniciar(async () => {
      const r = await alterarUsuario(u.id, mudanca)
      if (!r.ok) setAviso({ tipo: "erro", texto: r.erro })
    })
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
      <form onSubmit={criar} className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold">Novo usuário</h2>
        <Campo id="nome" rotulo="Nome" required />
        <Campo id="email-novo" rotulo="E-mail" type="email" required />
        <Campo
          id="senha-nova"
          rotulo="Senha inicial (mínimo 10 caracteres)"
          type="password"
          minLength={10}
          autoComplete="new-password"
          required
        />
        <div className="flex flex-col gap-2">
          <Label htmlFor="papel">Papel</Label>
          <select
            id="papel"
            name="papel"
            defaultValue="EDITOR"
            className="h-11 rounded-md border border-input bg-noite/60 px-3 text-sm"
          >
            <option value="EDITOR">Editor (publica o próprio conteúdo)</option>
            <option value="ADMIN">Admin (gerencia tudo e todos)</option>
          </select>
        </div>
        {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
        <Button type="submit" disabled={pendente} className="h-11 self-start rounded-full px-5">
          Criar usuário
        </Button>
      </form>

      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Equipe</h2>
        <ul className="divide-y rounded-2xl border" aria-busy={pendente}>
          {equipe.map((u) => {
            const souEu = u.id === eu.id
            return (
              <li key={u.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-medium">
                    {u.nome} {souEu && <span className="text-muted-foreground">(você)</span>}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">{u.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <label className="sr-only" htmlFor={`papel-${u.id}`}>
                    Papel de {u.nome}
                  </label>
                  <select
                    id={`papel-${u.id}`}
                    value={u.papel}
                    disabled={souEu || pendente}
                    onChange={(e) => alterar(u, { papel: e.target.value as Papel })}
                    className="h-9 rounded-md border border-input bg-noite/60 px-2 text-sm disabled:opacity-60"
                  >
                    <option value="EDITOR">Editor</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                  <div className="flex items-center gap-2">
                    <Switch
                      id={`ativo-${u.id}`}
                      checked={u.ativo}
                      disabled={souEu || pendente}
                      onCheckedChange={(v) => alterar(u, { ativo: v })}
                    />
                    <Label htmlFor={`ativo-${u.id}`} className="text-sm">
                      Ativo
                    </Label>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

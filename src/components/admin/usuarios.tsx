"use client"

import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Aviso, Campo } from "@/components/admin/campos"
import { chamar, ErroApi, type Papel, type Sessao, type Usuario } from "@/lib/api"

const papeis: { valor: Papel; rotulo: string }[] = [
  { valor: "EDITOR", rotulo: "Editor (publica o próprio conteúdo)" },
  { valor: "ADMIN", rotulo: "Admin (gerencia tudo e todos)" },
]

export function Usuarios({ sessao, aoExpirar }: { sessao: Sessao; aoExpirar: () => void }) {
  const [lista, setLista] = useState<Usuario[] | null>(null)
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)

  const tratar = useCallback(
    (e: unknown) => {
      if (e instanceof ErroApi && e.status === 401) return aoExpirar()
      setAviso({ tipo: "erro", texto: e instanceof ErroApi ? e.message : "Não foi possível conectar ao servidor." })
    },
    [aoExpirar]
  )

  const carregar = useCallback(() => {
    chamar<Usuario[]>("/api/admin/usuarios", { token: sessao.token }).then(setLista).catch(tratar)
  }, [sessao.token, tratar])

  useEffect(carregar, [carregar])

  async function criar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    try {
      await chamar("/api/admin/usuarios", {
        method: "POST",
        token: sessao.token,
        body: JSON.stringify({ nome: d.get("nome"), email: d.get("email-novo"), senha: d.get("senha-nova"), papel: d.get("papel") }),
      })
      f.reset()
      setAviso({ tipo: "ok", texto: "Usuário criado. Passe o e-mail e a senha para a pessoa por um canal seguro." })
      carregar()
    } catch (e) {
      tratar(e)
    }
  }

  async function alterar(u: Usuario, mudanca: { papel?: Papel; ativo?: boolean }) {
    try {
      if (mudanca.ativo !== undefined) {
        await chamar(`/api/admin/usuarios/${u.id}/ativo`, { method: "PATCH", token: sessao.token, body: JSON.stringify({ ativo: mudanca.ativo }) })
      } else {
        await chamar(`/api/admin/usuarios/${u.id}`, { method: "PUT", token: sessao.token, body: JSON.stringify({ papel: mudanca.papel }) })
      }
      carregar()
    } catch (e) {
      tratar(e)
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
      <form onSubmit={criar} className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold">Novo usuário</h2>
        <Campo id="nome" rotulo="Nome" required />
        <Campo id="email-novo" rotulo="E-mail" type="email" required />
        <Campo id="senha-nova" rotulo="Senha inicial (mínimo 10 caracteres)" type="password" minLength={10} autoComplete="new-password" required />
        <div className="flex flex-col gap-2">
          <Label htmlFor="papel">Papel</Label>
          <select id="papel" name="papel" defaultValue="EDITOR" className="h-11 rounded-md border border-input bg-noite/60 px-3 text-sm">
            {papeis.map((p) => (
              <option key={p.valor} value={p.valor}>
                {p.rotulo}
              </option>
            ))}
          </select>
        </div>
        {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
        <Button type="submit" className="h-11 self-start rounded-full px-5">
          Criar usuário
        </Button>
      </form>

      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Equipe</h2>
        {!lista ? (
          <p className="text-muted-foreground">Carregando...</p>
        ) : (
          <ul className="divide-y rounded-2xl border">
            {lista.map((u) => {
              const souEu = u.id === sessao.usuario.id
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
                      disabled={souEu}
                      onChange={(e) => alterar(u, { papel: e.target.value as Papel })}
                      className="h-9 rounded-md border border-input bg-noite/60 px-2 text-sm disabled:opacity-60"
                    >
                      <option value="EDITOR">Editor</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                    <div className="flex items-center gap-2">
                      <Switch id={`ativo-${u.id}`} checked={u.ativo} disabled={souEu} onCheckedChange={(v) => alterar(u, { ativo: v })} />
                      <Label htmlFor={`ativo-${u.id}`} className="text-sm">
                        Ativo
                      </Label>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}

"use client"

import { useState, useTransition } from "react"
import { UserPlus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Aviso, Campo } from "@/components/admin/campos"
import { TabelaDados, type Coluna } from "@/components/admin/tabela-dados"
import { alterarUsuario, criarUsuario } from "@/app/admin/actions"
import type { Papel, Usuario } from "@/server/esquemas"

export function Usuarios({ eu, equipe }: { eu: Usuario; equipe: Usuario[] }) {
  const [aviso, setAviso] = useState<{ tipo: "erro" | "ok"; texto: string } | null>(null)
  const [pendente, iniciar] = useTransition()

  function alterar(u: Usuario, mudanca: { papel: Papel } | { ativo: boolean }) {
    iniciar(async () => {
      const r = await alterarUsuario(u.id, mudanca)
      setAviso(r.ok ? null : { tipo: "erro", texto: r.erro })
    })
  }

  const colunas: Coluna<Usuario>[] = [
    {
      titulo: "Pessoa",
      celula: (u) => (
        <div className="min-w-0">
          <p className="font-medium">
            {u.nome} {u.id === eu.id && <span className="text-muted-foreground">(você)</span>}
          </p>
          <p className="truncate text-sm text-muted-foreground">{u.email}</p>
        </div>
      ),
    },
    {
      titulo: "Papel",
      className: "w-40",
      celula: (u) => (
        <>
          <label className="sr-only" htmlFor={`papel-${u.id}`}>
            Papel de {u.nome}
          </label>
          <select
            id={`papel-${u.id}`}
            value={u.papel}
            disabled={u.id === eu.id || pendente}
            onChange={(e) => alterar(u, { papel: e.target.value as Papel })}
            className="h-9 rounded-md border border-input bg-noite/60 px-2 text-sm disabled:opacity-60"
          >
            <option value="EDITOR">Editor</option>
            <option value="ADMIN">Admin</option>
          </select>
        </>
      ),
    },
    {
      titulo: "Acesso",
      className: "w-36",
      celula: (u) => (
        <div className="flex items-center gap-2">
          <Switch
            id={`ativo-${u.id}`}
            checked={u.ativo}
            disabled={u.id === eu.id || pendente}
            onCheckedChange={(v) => alterar(u, { ativo: v })}
          />
          <Label htmlFor={`ativo-${u.id}`} className="text-sm">
            {u.ativo ? "Ativo" : <Badge variant="secondary">Desativado</Badge>}
          </Label>
        </div>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      {aviso && <Aviso tipo={aviso.tipo}>{aviso.texto}</Aviso>}
      <TabelaDados
        linhas={equipe}
        colunas={colunas}
        chave={(u) => u.id}
        textoBusca={(u) => `${u.nome} ${u.email}`}
        rotuloBusca="Buscar por nome ou e-mail"
        acoes={<NovoUsuario aoCriar={(texto) => setAviso({ tipo: "ok", texto })} />}
      />
    </div>
  )
}

function NovoUsuario({ aoCriar }: { aoCriar: (texto: string) => void }) {
  const [aberto, setAberto] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [pendente, iniciar] = useTransition()

  function criar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    iniciar(async () => {
      const r = await criarUsuario({
        nome: String(d.get("nome")),
        email: String(d.get("email-novo")),
        senha: String(d.get("senha-nova")),
        papel: d.get("papel") as Papel,
      })
      if (!r.ok) return setErro(r.erro)
      setErro(null)
      setAberto(false)
      aoCriar("Usuário criado. Passe o e-mail e a senha para a pessoa por um canal seguro.")
    })
  }

  return (
    <Sheet open={aberto} onOpenChange={setAberto}>
      <SheetTrigger asChild>
        <Button className="h-10 rounded-full">
          <UserPlus data-icon="inline-start" />
          Novo usuário
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Novo usuário</SheetTitle>
          <SheetDescription>A pessoa entra com este e-mail e troca a senha em Minha conta.</SheetDescription>
        </SheetHeader>
        <form onSubmit={criar} className="flex flex-col gap-5 px-4">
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
          {erro && (
            <Aviso tipo="erro" titulo="Não foi possível criar">
              {erro}
            </Aviso>
          )}
          <Button type="submit" disabled={pendente} className="h-11 rounded-full">
            {pendente ? "Criando..." : "Criar usuário"}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  )
}

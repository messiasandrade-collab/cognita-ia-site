"use client"

import { useCallback, useState, useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Login } from "@/components/admin/login"
import { Novidades } from "@/components/admin/novidades"
import { Publicacoes } from "@/components/admin/publicacoes"
import { Usuarios } from "@/components/admin/usuarios"
import { Conta } from "@/components/admin/conta"
import { Aviso } from "@/components/admin/campos"
import { apiConfigurada, salvarSessao, sessaoSalva, type Sessao } from "@/lib/api"

const nada = () => () => {}

export function Painel() {
  const salva = useSyncExternalStore(nada, () => JSON.stringify(sessaoSalva()), () => "null")
  const [sessao, setSessao] = useState<Sessao | null | undefined>(undefined)
  const atual: Sessao | null = sessao === undefined ? (JSON.parse(salva) as Sessao | null) : sessao
  const [expirou, setExpirou] = useState(false)

  const sair = useCallback(() => {
    salvarSessao(null)
    setSessao(null)
  }, [])

  const aoExpirar = useCallback(() => {
    sair()
    setExpirou(true)
  }, [sair])

  if (!apiConfigurada) {
    return <Aviso tipo="erro">O painel ainda não está conectado ao servidor. Configure NEXT_PUBLIC_API_URL no build do site.</Aviso>
  }

  if (!atual) {
    return (
      <div className="flex flex-col gap-6">
        {expirou && (
          <div className="mx-auto w-full max-w-sm">
            <Aviso tipo="erro">Sua sessão expirou. Entre de novo.</Aviso>
          </div>
        )}
        <Login
          aoEntrar={(s) => {
            setExpirou(false)
            setSessao(s)
          }}
        />
      </div>
    )
  }

  const admin = atual.usuario.papel === "ADMIN"

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold">Painel</h1>
          <p className="mt-1 text-muted-foreground">
            {atual.usuario.nome}, {admin ? "admin" : "editor"}
          </p>
        </div>
        <Button variant="outline" className="rounded-full bg-transparent" onClick={sair}>
          Sair
        </Button>
      </div>
      <Tabs defaultValue="novidades">
        <TabsList>
          <TabsTrigger value="novidades">Novidades</TabsTrigger>
          <TabsTrigger value="publicacoes">Publicações</TabsTrigger>
          {admin && <TabsTrigger value="usuarios">Usuários</TabsTrigger>}
          <TabsTrigger value="conta">Minha conta</TabsTrigger>
        </TabsList>
        <TabsContent value="novidades" className="pt-8">
          <Novidades sessao={atual} aoExpirar={aoExpirar} />
        </TabsContent>
        <TabsContent value="publicacoes" className="pt-8">
          <Publicacoes sessao={atual} aoExpirar={aoExpirar} />
        </TabsContent>
        {admin && (
          <TabsContent value="usuarios" className="pt-8">
            <Usuarios sessao={atual} aoExpirar={aoExpirar} />
          </TabsContent>
        )}
        <TabsContent value="conta" className="pt-8">
          <Conta sessao={atual} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

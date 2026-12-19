"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Novidades } from "@/components/admin/novidades"
import { Publicacoes } from "@/components/admin/publicacoes"
import { Usuarios } from "@/components/admin/usuarios"
import { Conta } from "@/components/admin/conta"
import { Envios } from "@/components/admin/envios"
import { Eventos } from "@/components/admin/eventos"
import { PaginaInicial } from "@/components/admin/pagina-inicial"
import { sair } from "@/app/admin/actions"
import type { Envio, Evento, Post, Publicacao, Usuario } from "@/server/esquemas"

type Props = {
  eu: Usuario
  posts: Post[]
  publicacoes: Publicacao[]
  equipe: Usuario[]
  envios: Envio[]
  eventos: Evento[]
  textos: Record<string, string>
}

export function Painel({ eu, posts, publicacoes, equipe, envios, eventos, textos }: Props) {
  const novos = envios.filter((e) => e.status === "NOVO").length
  const admin = eu.papel === "ADMIN"
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold">Painel</h1>
          <p className="mt-1 text-muted-foreground">
            {eu.nome}, {admin ? "admin" : "editor"}
          </p>
        </div>
        <form action={sair}>
          <Button type="submit" variant="outline" className="rounded-full bg-transparent">
            Sair
          </Button>
        </form>
      </div>
      <Tabs defaultValue={novos > 0 ? "envios" : "novidades"}>
        <TabsList>
          <TabsTrigger value="envios">
            Envios
            {novos > 0 && (
              <span className="ml-1.5 rounded-full bg-musgo px-1.5 text-xs font-medium text-noite tabular-nums">
                {novos}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="novidades">Novidades</TabsTrigger>
          <TabsTrigger value="publicacoes">Publicações</TabsTrigger>
          <TabsTrigger value="eventos">Eventos</TabsTrigger>
          {admin && <TabsTrigger value="pagina">Página inicial</TabsTrigger>}
          {admin && <TabsTrigger value="usuarios">Usuários</TabsTrigger>}
          <TabsTrigger value="conta">Minha conta</TabsTrigger>
        </TabsList>
        <TabsContent value="envios" className="pt-8">
          <Envios lista={envios} />
        </TabsContent>
        <TabsContent value="novidades" className="pt-8">
          <Novidades eu={eu} posts={posts} />
        </TabsContent>
        <TabsContent value="publicacoes" className="pt-8">
          <Publicacoes lista={publicacoes} />
        </TabsContent>
        <TabsContent value="eventos" className="pt-8">
          <Eventos eu={eu} lista={eventos} />
        </TabsContent>
        {admin && (
          <TabsContent value="pagina" className="pt-8">
            <PaginaInicial personalizados={textos} />
          </TabsContent>
        )}
        {admin && (
          <TabsContent value="usuarios" className="pt-8">
            <Usuarios eu={eu} equipe={equipe} />
          </TabsContent>
        )}
        <TabsContent value="conta" className="pt-8">
          <Conta />
        </TabsContent>
      </Tabs>
    </div>
  )
}

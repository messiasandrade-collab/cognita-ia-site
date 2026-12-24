import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Login } from "@/components/admin/login"
import { usuarioLogado } from "@/server/sessao"

export const metadata: Metadata = { title: "Entrar no painel", robots: { index: false, follow: false } }

export default async function Entrar() {
  if (await usuarioLogado()) redirect("/admin/")
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10">
        <Login />
      </main>
    </>
  )
}

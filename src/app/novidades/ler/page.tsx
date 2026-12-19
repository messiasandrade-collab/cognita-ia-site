import type { Metadata } from "next"
import { Suspense } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Leitura } from "./leitura"

export const metadata: Metadata = { title: "Novidade" }

// O slug vem na query (?slug=) porque o site é estático e os posts mudam sem novo build (ADR 0006 da API).
export default function LerNovidade() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 pt-32 pb-24 md:px-10">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-mata" />}>
          <Leitura />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  )
}

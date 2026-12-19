import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { Painel } from "@/components/admin/painel"

export const metadata: Metadata = {
  title: "Painel",
  robots: { index: false, follow: false },
}

export default function Admin() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10">
        <Painel />
      </main>
    </>
  )
}

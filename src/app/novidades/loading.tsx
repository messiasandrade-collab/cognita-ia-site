import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Skeleton } from "@/components/ui/skeleton"

export default function CarregandoNovidades() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10" aria-busy="true">
        <Skeleton className="h-14 w-64" />
        <Skeleton className="mt-6 h-6 w-96 max-w-full" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-80 rounded-3xl" />
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

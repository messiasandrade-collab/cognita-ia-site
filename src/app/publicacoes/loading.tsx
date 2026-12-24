import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Skeleton } from "@/components/ui/skeleton"

export default function CarregandoPublicacoes() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-10" aria-busy="true">
        <Skeleton className="h-14 w-72" />
        <Skeleton className="mt-6 h-6 w-96 max-w-full" />
        <div className="mt-14 divide-y border-y">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="grid gap-3 py-8 md:grid-cols-[6rem_1fr] md:gap-8">
              <Skeleton className="h-5 w-14" />
              <div className="flex flex-col gap-3">
                <Skeleton className="h-7 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-44" />
              </div>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

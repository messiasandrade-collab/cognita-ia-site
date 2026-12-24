import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Skeleton } from "@/components/ui/skeleton"

export default function CarregandoNovidade() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 pt-32 pb-24 md:px-10" aria-busy="true">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-8 h-4 w-28" />
        <Skeleton className="mt-3 h-14 w-full" />
        <Skeleton className="mt-10 aspect-[16/9] w-full rounded-3xl" />
        <div className="mt-10 flex flex-col gap-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-11/12" />
          <Skeleton className="h-5 w-4/5" />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Skeleton } from "@/components/ui/skeleton"

export default function CarregandoProjeto() {
  return (
    <>
      <SiteHeader />
      <main aria-busy="true">
        <section className="flex min-h-[85svh] items-end bg-noite">
          <div className="mx-auto w-full max-w-6xl px-6 pt-32 pb-16 md:px-10">
            <Skeleton className="h-6 w-36 rounded-full" />
            <Skeleton className="mt-6 h-16 w-2/3" />
            <Skeleton className="mt-4 h-9 w-1/2" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

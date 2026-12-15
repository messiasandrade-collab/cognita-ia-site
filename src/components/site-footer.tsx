import Link from "next/link"
import { LogoMark } from "@/components/brand/logo"

export function SiteFooter() {
  return (
    <footer className="border-t py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 md:px-10">
        <span className="inline-flex items-center gap-3">
          <LogoMark className="size-6 text-papel" />
          Cognita Labs, Centro Universitário Fametro, Manaus
        </span>
        <span className="flex gap-6">
          <Link href="/marca" className="hover:text-papel">
            Marca e design system
          </Link>
          <span>© 2026</span>
        </span>
      </div>
    </footer>
  )
}

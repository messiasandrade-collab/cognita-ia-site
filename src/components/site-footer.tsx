import { LogoMark } from "@/components/brand/logo"

export function SiteFooter() {
  return (
    <footer className="rodape-adiado border-t py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 md:px-10">
        <span className="inline-flex items-center gap-3">
          <LogoMark className="size-6 text-papel" />
          Cognita Labs, Centro Universitário Fametro, Manaus
        </span>
        <span className="flex gap-6">
          <a href="https://www.fabiobrasileiro.me" target="_blank" rel="noreferrer" className="hover:text-papel">
            Criado por fabiobrasileiro.me
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <span>© 2026</span>
        </span>
      </div>
    </footer>
  )
}

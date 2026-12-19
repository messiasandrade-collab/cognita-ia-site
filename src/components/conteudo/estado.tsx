import { cn } from "@/lib/utils"

/** Carregando, vazio e erro das seções que dependem da API. */
export function Estado({
  tipo,
  children,
  className,
}: {
  tipo: "carregando" | "vazio" | "erro"
  children?: React.ReactNode
  className?: string
}) {
  if (tipo === "carregando") {
    return (
      <div className={cn("grid gap-4 md:grid-cols-3", className)} aria-busy="true" aria-label="Carregando">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 animate-pulse rounded-3xl bg-mata" />
        ))}
      </div>
    )
  }
  return (
    <p
      role={tipo === "erro" ? "alert" : undefined}
      className={cn("rounded-3xl border border-dashed p-8 text-muted-foreground", className)}
    >
      {children}
    </p>
  )
}

"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

/** Miniatura que avisa quando a foto não carrega (ex.: fotos antigas no ImgBB, que não abre no Brasil). */
export function Miniatura({ src, className }: { src: string | null; className?: string }) {
  const [falhou, setFalhou] = useState<string | null>(null)
  const quebrada = src !== null && falhou === src
  return (
    <div className={cn("relative aspect-[16/10] shrink-0 overflow-hidden rounded-lg border bg-noite/60", className)}>
      {src && !quebrada ? (
        // eslint-disable-next-line @next/next/no-img-element -- foto do próprio servidor ou URL externa ainda não validada
        <img src={src} alt="" onError={() => setFalhou(src)} className="size-full object-cover" />
      ) : (
        <span className="grid size-full place-items-center px-1 text-center text-[11px] leading-tight text-muted-foreground">
          {quebrada ? "Foto indisponível" : "Sem foto"}
        </span>
      )}
    </div>
  )
}

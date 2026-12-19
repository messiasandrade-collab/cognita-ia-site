import { cn } from "@/lib/utils"

/**
 * Símbolo Cognita: uma órbita aberta em forma de "C" (o laboratório),
 * a semente no centro (a ideia) e a faísca na ponta da órbita (o projeto saindo para o mundo).
 */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("size-8", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        d="M37.6 13.2A17 17 0 1 0 37.6 34.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="5.5" fill="var(--musgo)" />
      <circle cx="40.5" cy="9.5" r="3.5" fill="var(--igarape)" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-papel", className)}>
      <LogoMark />
      <span className="font-heading text-lg leading-none font-semibold tracking-tight">
        cognita<span className="font-normal text-muted-foreground">labs</span>
      </span>
    </span>
  )
}

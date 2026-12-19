import { CircleAlert, CircleCheck } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export const campo = "h-11 bg-noite/60"

export function Campo({
  id,
  rotulo,
  className,
  ...props
}: { id: string; rotulo: string } & React.ComponentProps<typeof Input>) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id}>{rotulo}</Label>
      <Input id={id} name={id} className={campo} {...props} />
    </div>
  )
}

export function CampoTexto({
  id,
  rotulo,
  className,
  ...props
}: { id: string; rotulo: string } & React.ComponentProps<typeof Textarea>) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id}>{rotulo}</Label>
      <Textarea id={id} name={id} className="bg-noite/60" {...props} />
    </div>
  )
}

/** Aviso do painel: título curto em negrito e, abaixo, o que aconteceu ou o que fazer. */
export function Aviso({
  tipo,
  titulo,
  children,
}: {
  tipo: "erro" | "ok"
  titulo?: string
  children: React.ReactNode
}) {
  const Icone = tipo === "erro" ? CircleAlert : CircleCheck
  return (
    <div
      role={tipo === "erro" ? "alert" : "status"}
      className={cn(
        "flex gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed",
        tipo === "erro"
          ? "border-destructive/40 bg-destructive/10 text-foreground"
          : "border-igarape/40 bg-igarape/10 text-foreground",
      )}
    >
      <Icone
        aria-hidden="true"
        className={cn("mt-0.5 size-4 shrink-0", tipo === "erro" ? "text-destructive" : "text-igarape")}
      />
      <div className="flex flex-col gap-0.5">
        {titulo && <p className="font-medium">{titulo}</p>}
        <p className={cn(titulo && "text-muted-foreground")}>{children}</p>
      </div>
    </div>
  )
}

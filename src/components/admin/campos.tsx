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

export function Aviso({ tipo, children }: { tipo: "erro" | "ok"; children: React.ReactNode }) {
  return (
    <p
      role={tipo === "erro" ? "alert" : "status"}
      className={cn(
        "rounded-xl border p-3 text-sm",
        tipo === "erro" ? "border-destructive/40 bg-destructive/10" : "border-igarape/40 bg-igarape/10",
      )}
    >
      {children}
    </p>
  )
}

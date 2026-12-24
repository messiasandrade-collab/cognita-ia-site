"use client"

import { useState } from "react"
import { CalendarDays, CircleAlert, CircleCheck } from "lucide-react"
import { ptBR } from "react-day-picker/locale"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
export function Aviso({ tipo, titulo, children }: { tipo: "erro" | "ok"; titulo?: string; children: React.ReactNode }) {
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

/** "2026-12-12" -> Date local (sem fuso), e o caminho inverso. Datas de evento não têm hora. */
function paraData(dia: string) {
  const [a, m, d] = dia.split("-").map(Number)
  return a && m && d ? new Date(a, m - 1, d) : undefined
}
function paraDia(data: Date) {
  return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}-${String(data.getDate()).padStart(2, "0")}`
}

/** Data com o calendário do shadcn num popover. O valor é sempre "AAAA-MM-DD". */
export function CampoData({
  id,
  rotulo,
  valor,
  aoMudar,
  obrigatorio,
}: {
  id: string
  rotulo: string
  valor: string
  aoMudar: (dia: string) => void
  obrigatorio?: boolean
}) {
  const [aberto, setAberto] = useState(false)
  const data = paraData(valor)
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{rotulo}</Label>
      <Popover open={aberto} onOpenChange={setAberto}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            type="button"
            variant="outline"
            aria-required={obrigatorio}
            className={cn(campo, "justify-start rounded-md px-3 font-normal", !data && "text-muted-foreground")}
          >
            <CalendarDays data-icon="inline-start" />
            {data
              ? data.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })
              : "Escolha a data"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            locale={ptBR}
            selected={data}
            defaultMonth={data}
            onSelect={(d) => {
              if (d) aoMudar(paraDia(d))
              setAberto(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

/** Lista de escolhas com o Select do shadcn. Opção com valor "" vira "nenhum" (o Radix não aceita valor vazio). */
export function CampoSelecao({
  id,
  rotulo,
  valor,
  aoMudar,
  opcoes,
  desabilitado,
  rotuloOculto,
  className,
}: {
  id: string
  rotulo: string
  valor: string
  aoMudar: (valor: string) => void
  opcoes: { valor: string; rotulo: string }[]
  desabilitado?: boolean
  rotuloOculto?: boolean
  className?: string
}) {
  const NENHUM = "__nenhum__"
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className={cn(rotuloOculto && "sr-only")}>
        {rotulo}
      </Label>
      <Select value={valor || NENHUM} onValueChange={(v) => aoMudar(v === NENHUM ? "" : v)} disabled={desabilitado}>
        <SelectTrigger id={id} className={cn(campo, "w-full")}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {opcoes.map((o) => (
              <SelectItem key={o.valor || NENHUM} value={o.valor || NENHUM}>
                {o.rotulo}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

import "server-only"
import { createHash } from "node:crypto"
import type { Usuario } from "@/server/esquemas"

/**
 * Foto da pessoa no painel: a que ela enviou (ImgBB) ou o Gravatar do e-mail.
 * O Gravatar recebe só o hash SHA-256 do e-mail; d=404 faz o componente cair nas iniciais quando não há foto.
 */
export function avatarDe(u: Pick<Usuario, "email" | "fotoUrl">) {
  if (u.fotoUrl) return u.fotoUrl
  const hash = createHash("sha256").update(u.email.trim().toLowerCase()).digest("hex")
  return `https://gravatar.com/avatar/${hash}?s=96&d=404`
}

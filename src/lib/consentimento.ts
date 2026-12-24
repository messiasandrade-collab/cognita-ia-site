// Escolha da pessoa no aviso de privacidade, guardada só no navegador.
export const CHAVE_CONSENTIMENTO = "cognita-privacidade"
const CHAVE_VISITANTE = "cognita-visitante"
export const EVENTO_CONSENTIMENTO = "cognita-consentimento"

export type Escolha = "aceito" | "recusado" | null

export function escolhaAtual(): Escolha {
  const v = localStorage.getItem(CHAVE_CONSENTIMENTO)
  // "ok" era o antigo "Entendi", que não perguntava sobre estatísticas: pergunta de novo.
  return v === "aceito" || v === "recusado" ? v : null
}

export function salvarEscolha(escolha: Exclude<Escolha, null>) {
  localStorage.setItem(CHAVE_CONSENTIMENTO, escolha)
  if (escolha === "recusado") localStorage.removeItem(CHAVE_VISITANTE)
  window.dispatchEvent(new Event(EVENTO_CONSENTIMENTO))
}

/** Id aleatório deste navegador, criado só depois do aceite. Não identifica a pessoa. */
export function idVisitante() {
  let id = localStorage.getItem(CHAVE_VISITANTE)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(CHAVE_VISITANTE, id)
  }
  return id
}

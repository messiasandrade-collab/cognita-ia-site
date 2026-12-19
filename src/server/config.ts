import "server-only"

// Único lugar que lê variáveis de ambiente (recomendação da doc de Data Security do Next).
// API_URL é lida em tempo de execução: a mesma imagem Docker serve dev, homologação e produção.
export const config = {
  apiUrl: (process.env.API_URL ?? "").replace(/\/$/, ""),
  producao: process.env.NODE_ENV === "production",
}

export const apiConfigurada = () => config.apiUrl !== ""

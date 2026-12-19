# Site estático (output: "export") servido pelo Nginx, como indica a documentação do Next.js.
# Para GitHub Pages o Docker não é necessário; esta imagem serve para rodar o site em qualquer servidor
# (ex.: Dokploy na VM Oracle) e para testar localmente igual à produção.

# 1) Build do export estático. NEXT_PUBLIC_API_URL entra no build (variável pública, não é segredo).
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG NEXT_PUBLIC_API_URL=""
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# 2) Só os arquivos gerados, servidos pelo Nginx sem root (porta 8080).
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:8080/ >/dev/null || exit 1

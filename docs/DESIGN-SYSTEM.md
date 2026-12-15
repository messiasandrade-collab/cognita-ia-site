# Design system do Cognita Labs

## Conceito

**Noite amazônica.** O laboratório é um campo escuro onde ideias acendem e se conectam. O site é escuro por padrão, com texto cor de papel e dois acentos tirados da Amazônia: urucum (ação) e rio (estado). A herança vem do Tupã Anhangá, o primeiro projeto do laboratório.

Tom de voz: direto, em português simples, falando com estudante. Sem slogans vazios, sem rótulos decorativos, sem travessões. As regras de texto seguem o [unslop-ui](https://github.com/felipebasurto/unslop-ui).

## Logo

Uma órbita aberta em forma de C (o laboratório), a semente no centro (a ideia) e a faísca na ponta da órbita (o projeto saindo para o mundo).

- Componente: `LogoMark` e `Logo` em `src/components/brand/logo.tsx`
- Favicon: `src/app/icon.svg`
- Respiro mínimo: metade da altura do símbolo
- Wordmark: `cognita` em Bricolage Grotesque semibold + `labs` em peso regular e cor suave
- Versões: sobre noite (órbita papel), sobre papel (órbita noite), sobre urucum (órbita e semente em noite)

## Cores

| Token | Uso | Valor |
|---|---|---|
| `--noite` | Fundo | `oklch(0.16 0.014 170)` |
| `--mata` | Superfícies e cartões | `oklch(0.205 0.018 168)` |
| `--papel` | Texto principal | `oklch(0.94 0.015 85)` |
| `--urucum` | Ações, destaque, foco | `oklch(0.68 0.16 40)` |
| `--rio` | Estado e dados | `oklch(0.74 0.1 180)` |
| `--jenipapo` | Linhas e divisórias | `oklch(0.3 0.02 170)` |

As variáveis do shadcn/ui (`--background`, `--primary`, `--border`...) apontam para esses tokens, então todo componente novo já nasce na marca. No Tailwind: `bg-noite`, `text-urucum`, `border-rio/40` etc.

Regras:
- Urucum só em ação (botões, links principais) e em um destaque por tela.
- Rio só para estado real vindo de dado (ex.: "Comunidade ativa").
- Texto sobre urucum é sempre noite.

## Tipografia

| Família | Uso | Classe |
|---|---|---|
| Bricolage Grotesque | Títulos | `font-heading` |
| Inter | Texto e interface | `font-sans` |
| JetBrains Mono | Status, datas, dados | `font-mono` |

Títulos usam `text-wrap: balance` e tracking −0.02em. Pesos máximos: 600 (sem 800/900).

## Componentes

Base shadcn/ui (Radix) em `src/components/ui/`. Convenções do site:

- Botões: pílula (`rounded-full`), altura 44 a 48 px nas chamadas principais.
- Badge de status: contorno, `font-mono`, cor vinda do status do projeto em `site.ts`.
- Cartões: `rounded-3xl`, borda de 1 px, sem sombra colorida e sem faixa colorida na borda.

## Movimento

- Uma entrada cinematográfica no hero (título revelado linha a linha). Nenhuma outra seção anima ao aparecer.
- Movimento responde à pessoa: a constelação reage ao ponteiro, o hero recua ao rolar, a linha de "Da ideia ao projeto" se desenha com a rolagem.
- Curva padrão: `--ease-cinema` = `cubic-bezier(0.22, 1, 0.36, 1)`.
- `prefers-reduced-motion`: tudo aparece no estado final e a constelação vira um quadro estático.
- A constelação pausa quando sai da tela (IntersectionObserver).

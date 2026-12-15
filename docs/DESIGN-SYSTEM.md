# Design system do Cognita Labs

## Conceito

**Rio Negro.** O laboratório é a noite azul do Rio Negro, onde as ideias acendem. O site é escuro por padrão e tem modo claro (botão de lua e sol no topo). A cor de ação é o açaí (violeta), o estado usa o rio (ciano) e os prêmios usam o tucumã (amarelo).

Tom de voz: direto, em português simples, falando com qualquer pessoa que tenha uma ideia. O hub nasceu na Fametro, mas é aberto. Sem slogans vazios, sem rótulos decorativos, sem travessões. As regras de texto seguem o [unslop-ui](https://github.com/felipebasurto/unslop-ui).

## Logo

Uma órbita aberta em forma de C (o laboratório), a semente no centro (a ideia) e a faísca na ponta da órbita (o projeto saindo para o mundo).

- Componente: `LogoMark` e `Logo` em `src/components/brand/logo.tsx`
- No topo do site, `LogoAnimado` presta uma homenagem ao Luxo Jr. da Pixar: a faísca entra pulando, amassa o "i" de cognita ao pousar e vira o pingo dele. Roda uma vez por visita e de novo ao passar o mouse.
- Favicon: `src/app/icon.svg`
- Respiro mínimo: metade da altura do símbolo
- Wordmark: `cognita` em Bricolage Grotesque semibold + `labs` em peso regular e cor suave
- Versões: sobre noite (órbita papel), sobre papel (órbita noite), sobre urucum (órbita e semente em noite)

## Cores

| Token | Uso | Escuro | Claro |
|---|---|---|---|
| `--noite` | Fundo | `oklch(0.155 0.03 265)` | `oklch(0.975 0.006 250)` |
| `--mata` | Superfícies e cartões | `oklch(0.205 0.035 265)` | `oklch(0.945 0.012 255)` |
| `--papel` | Texto principal | `oklch(0.945 0.012 260)` | `oklch(0.2 0.03 265)` |
| `--acai` | Ações, destaque, foco | `oklch(0.72 0.15 290)` | `oklch(0.5 0.17 290)` |
| `--rio` | Estado e dados | `oklch(0.82 0.11 210)` | `oklch(0.5 0.1 215)` |
| `--tucuma` | Prêmios | `oklch(0.84 0.13 80)` | igual |
| `--igapo` | Profundidade em ilustrações | `oklch(0.38 0.14 285)` | `oklch(0.62 0.13 285)` |
| `--jenipapo` | Linhas e divisórias | `oklch(0.31 0.035 265)` | `oklch(0.86 0.015 260)` |
| `--tinta` | Texto sobre cores claras (ex.: tucumã) | `oklch(0.2 0.03 265)` | igual |

O modo claro troca os valores em `html.claro`. A classe `.escuro` força o tema escuro num trecho, como no topo das páginas de projeto, que fica sobre uma foto.

As variáveis do shadcn/ui (`--background`, `--primary`, `--border`...) apontam para esses tokens, então todo componente novo já nasce na marca. No Tailwind: `bg-noite`, `text-acai`, `border-rio/40` etc.

Regras:
- Açaí só em ação (botões, links principais) e em um destaque por tela.
- Rio só para estado real vindo de dado (ex.: "Comunidade ativa").
- Texto sobre tucumã usa `text-tinta`.

## Tipografia

| Família | Uso | Classe |
|---|---|---|
| Bricolage Grotesque | Títulos | `font-heading` |
| Instrument Sans | Texto e interface | `font-sans` |
| Instrument Serif itálico | Uma palavra de destaque por tela | `font-acento italic` |
| JetBrains Mono | Status, datas, dados | `font-mono` |

O Inter saiu por ser a fonte padrão de quase todo site gerado por IA. O serifado itálico é o toque cinematográfico: use em uma palavra, nunca em frases inteiras.

Títulos usam `text-wrap: balance` e tracking −0.02em. Pesos máximos: 600 (sem 800/900).

## Componentes

Base shadcn/ui (Radix) em `src/components/ui/`. Convenções do site:

- Botões: pílula (`rounded-full`), altura 44 a 48 px nas chamadas principais.
- Badge de status: contorno, `font-mono`, cor vinda do status do projeto em `site.ts`.
- Cartões de projeto em grade bento: o primeiro ocupa a largura toda, os seguintes dividem a linha com o cartão "O próximo pode ser o seu".
- Cada projeto tem uma cor de acento (`cor` em `site.ts`), usada no status e na borda ao passar o mouse.
- Prêmios usam badge tucumã sólido sobre a imagem. Temas do projeto usam pílulas neutras.
- Links de projeto abrem em nova aba.
- Cartões: `rounded-3xl`, borda de 1 px, sem faixa colorida na borda.

## Movimento

- Hero: a palavra "ideias" gigante com fotos reais dos projetos por dentro, que deslizam com a rolagem. É a única entrada animada da página.
- "Da ideia ao projeto": cena presa na tela em que uma pessoa caminha por uma trilha em subida, passa pelas cinco etapas e carrega uma luz que cresce até virar o projeto.
- Eventos: carrossel Embla. A foto do centro fica em tamanho cheio e as laterais diminuem conforme se afastam.
- Logo: pulo estilo Luxo Jr. descrito acima.
- Curva padrão: `--ease-cinema` = `cubic-bezier(0.22, 1, 0.36, 1)`.
- `prefers-reduced-motion`: tudo aparece no estado final, sem pulos nem escalas.

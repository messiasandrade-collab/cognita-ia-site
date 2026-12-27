import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import { site } from "@/content/site"
import { scriptTema } from "@/components/tema-toggle"
import { AvisoPrivacidade } from "@/components/aviso-privacidade"
import { ContadorVisitas } from "@/components/contador-visitas"

// Só as duas fontes do topo da página são pré-carregadas; as de detalhe (serifada e mono) entram depois, sem segurar o texto.
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" })
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  preload: false,
})
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Cognita Labs: hub de inovação aberto",
    template: "%s | Cognita Labs",
  },
  description: site.descricao,
  keywords: [
    "Cognita Labs",
    "hub de inovação",
    "inteligência artificial",
    "Manaus",
    "Amazônia",
    "Fametro",
    "pesquisa aplicada",
    "startups",
  ],
  authors: [{ name: site.nome, url: `${site.url}/` }],
  creator: site.nome,
  publisher: site.nome,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.nome,
    title: "Cognita Labs: hub de inovação aberto",
    description: site.descricao,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cognita Labs, hub de inovação aberto" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cognita Labs: hub de inovação aberto",
    description: site.descricao,
    images: ["/og.png"],
  },
}

export const viewport: Viewport = {
  themeColor: "#14170f",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        instrumentSans.variable,
        instrumentSerif.variable,
        bricolage.variable,
        jetbrains.variable,
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body className="flex min-h-svh flex-col">
        {children}
        <AvisoPrivacidade />
        <ContadorVisitas />
      </body>
    </html>
  )
}

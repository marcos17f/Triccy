import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import "./globals.css"

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-display" })
const body = Inter({ subsets: ["latin"], variable: "--f-body" })

export const metadata: Metadata = {
  title: "Triccy | Tricô premium",
  description: "Moda feminina em tricô premium, com caimento e acabamento impecáveis. São José do Rio Preto, SP. Enviamos para todo o Brasil.",
  openGraph: { title: "Triccy | Tricô premium", description: "Moda feminina em tricô premium.", images: ["/brand/perfil.webp"], locale: "pt_BR" },
  icons: { icon: "/brand/perfil.webp" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}

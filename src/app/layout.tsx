import type { Metadata } from "next"
import { Barlow_Condensed, Inter } from "next/font/google"
import "./globals.css"

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-display" })
const body = Inter({ subsets: ["latin"], variable: "--f-body" })

export const metadata: Metadata = {
  title: "Triccy | Moda feminina em tricô premium",
  description: "Tricô premium com caimento e acabamento impecáveis. São José do Rio Preto, SP. Enviamos para todo o Brasil.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}

import Nav from "@/components/Nav"
import Cursor from "@/components/Cursor"
import Hero from "@/components/Hero"
import Marquee from "@/components/Marquee"
import Categorias from "@/components/Categorias"
import Manifesto from "@/components/Manifesto"
import Looks from "@/components/Looks"
import Campanha from "@/components/Campanha"
import Arara from "@/components/Arara"
import Pecas from "@/components/Pecas"
import Provadores from "@/components/Provadores"
import ElasUsam from "@/components/ElasUsam"
import Dona from "@/components/Dona"
import Footer from "@/components/Footer"
import WhatsAppChat from "@/components/WhatsAppChat"
import { CartProvider } from "@/components/Cart"

const FRASES = ["Tricô premium", "Caimento impecável", "Acabamento que dura", "Enviamos para todo o Brasil"]

export default function Home() {
  return (
    <CartProvider>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee items={FRASES} />
        <Categorias />
        <Manifesto />
        <Looks />
        <Campanha />
        <Arara />
        <Pecas />
        <Provadores />
        <ElasUsam />
        <Dona />
      </main>
      <Footer />
      <WhatsAppChat />
    </CartProvider>
  )
}

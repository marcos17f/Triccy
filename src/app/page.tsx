import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Categorias from "@/components/Categorias"
import Looks from "@/components/Looks"
import Arara from "@/components/Arara"
import Pecas from "@/components/Pecas"
import Footer from "@/components/Footer"
import WhatsAppChat from "@/components/WhatsAppChat"

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Categorias />
        <Looks />
        <Arara />
        <Pecas />
      </main>
      <Footer />
      <WhatsAppChat />
    </>
  )
}

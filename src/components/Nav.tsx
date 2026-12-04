import { waLink } from "@/data/catalog"

export default function Nav() {
  return (
    <header className="nav">
      <a href="#topo" className="logo" aria-label="Triccy">TRICCY</a>
      <nav aria-label="Principal">
        <a href="#categorias">Categorias</a>
        <a href="#looks">Looks</a>
        <a href="#arara">Arara</a>
        <a href="#pecas">Peças</a>
      </nav>
      <a className="nav-cta" href={waLink("Olá! Vim pelo site da Triccy e quero ver as peças.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </header>
  )
}

import Media from "./Media"
import { waLink } from "@/data/catalog"

// Slot do vídeo de abertura: public/media/hero.mp4 (+ hero.jpg de poster). Sem arquivo, fica o fundo tonal.
const HERO_VIDEO: string | undefined = undefined
const HERO_POSTER: string | undefined = undefined

export default function Hero() {
  return (
    <section id="topo" className="hero">
      <Media className="hero-media" video={HERO_VIDEO} src={HERO_POSTER} label="Triccy" />
      <div className="hero-shade" />
      <div className="hero-copy">
        <small>Nova coleção · Tricô premium</small>
        <h1>O tricô<br />que veste bem</h1>
        <a className="pill" href={waLink("Olá! Quero ver a nova coleção da Triccy.")} target="_blank" rel="noopener noreferrer">Ver coleção →</a>
      </div>
    </section>
  )
}

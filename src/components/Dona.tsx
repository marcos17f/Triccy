"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { INSTAGRAM, waLink } from "@/data/catalog"

// Quem está por trás da marca. O texto é da própria Daniela (destaque "Sobre nós!" do Instagram).
export default function Dona() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.from(".dona-photo", { clipPath: "inset(0 0 100% 0)", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: root.current, start: "top 65%" } })
      gsap.from(".dona-txt > *", { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 60%" } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="dona" ref={root} className="dona">
      <div className="dona-photo"><img src="/brand/dona.webp" alt="Daniela Vanzato, fundadora da Triccy" loading="lazy" /></div>
      <div className="dona-txt">
        <p className="eyebrow">A Triccy</p>
        <h2>Um novo capítulo,<br />o mesmo carinho</h2>
        <p>Depois de 23 anos à frente da Stock House Importadora, <b>Daniela Vanzato</b> encerrou um ciclo muito especial para dar início a um novo capítulo, cheio de sonhos, desafios e, principalmente, muito carinho.</p>
        <p>A Triccy nasceu planejada com cuidado em cada detalhe. Representa o desejo de continuar trabalhando com aquilo que ela ama: moda, qualidade e peças que traduzem elegância e personalidade.</p>
        <p>Uma marca que une sofisticação, conforto e versatilidade, sempre com um olhar atento às tendências, sem deixar de lado a essência atemporal que torna cada peça especial.</p>
        <p className="sign">Obrigada! <span>Daniela Vanzato</span></p>
        <div className="dona-links">
          <a className="pill dark" data-cursor="Falar" href={waLink("Olá, Daniela! Vim pelo site da Triccy.")} target="_blank" rel="noopener noreferrer">Falar no WhatsApp →</a>
          <a className="pill ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@triccytrico</a>
        </div>
      </div>
    </section>
  )
}

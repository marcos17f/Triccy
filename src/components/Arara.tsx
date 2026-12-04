"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Media from "./Media"
import { products, brl } from "@/data/catalog"

// "Direto da arara": a seção fica fixa e a arara com as peças corre na horizontal conforme a rolagem.
export default function Arara() {
  const root = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const mm = gsap.matchMedia()
    mm.add("(min-width: 800px)", () => {
      const dist = () => Math.max(0, rail.current!.scrollWidth - window.innerWidth + 80)
      gsap.to(rail.current, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="arara" ref={root} className="arara">
      <h2>Direto da arara</h2>
      <p className="lead">Peças em tricô com caimento e acabamento impecáveis, do cabide para você.</p>
      <div className="rack">
        <div className="bar" />
        <div className="rail" ref={rail}>
          {products.map((p) => (
            <article key={p.id} className="hang">
              <i aria-hidden />
              <Media src={p.media} video={p.video} label={p.name} className="hang-img" />
              <h3>{p.name}</h3>
              <span>{brl(p.price)}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

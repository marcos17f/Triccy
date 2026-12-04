"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { categories } from "@/data/catalog"

// Lista gigante que destaca a categoria do centro conforme a rolagem (como a lista "TUDO / TÊNIS / BOTAS" do modelo).
export default function Categorias() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".cat-item")
      gsap.set(items, { opacity: 0.18 })
      items.forEach((el) =>
        ScrollTrigger.create({
          trigger: el, start: "top 58%", end: "bottom 42%",
          onToggle: (s) => gsap.to(el, { opacity: s.isActive ? 1 : 0.18, x: s.isActive ? 24 : 0, duration: 0.35, overwrite: true }),
        }),
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="categorias" ref={root} className="cats">
      <p className="eyebrow">Tudo em tricô</p>
      <ul>
        {categories.map((c) => (
          <li key={c.id} className="cat-item"><a href={`#pecas`} data-cat={c.id}>{c.label}</a></li>
        ))}
      </ul>
    </section>
  )
}

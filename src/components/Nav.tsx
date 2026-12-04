"use client"

import { useEffect, useRef } from "react"
import { waLink } from "@/data/catalog"
import { useCart } from "./Cart"

// O menu fica claro sobre seções escuras ([data-tone="dark"]) e escuro sobre as claras.
export default function Nav() {
  const ref = useRef<HTMLElement>(null)
  const { count, open } = useCart()

  useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = 0
      // ignora o próprio menu: pega o primeiro elemento embaixo dele
      const el = document.elementsFromPoint(innerWidth / 2, 34).find((e) => !e.closest("header.nav"))
      const dark = !!el?.closest('[data-tone="dark"]')
      ref.current?.classList.toggle("on-dark", dark)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    addEventListener("scroll", onScroll, { passive: true })
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <header ref={ref} className="nav on-dark">
      <a href="#topo" className="logo" aria-label="Triccy, tricô premium"><b>Triccy</b><small>Tricô premium</small></a>
      <nav aria-label="Principal">
        <a href="#categorias">Categorias</a>
        <a href="#looks">Looks</a>
        <a href="#arara">Arara</a>
        <a href="#pecas">Peças</a>
        <a href="#dona">A Triccy</a>
      </nav>
      <button className="nav-bag" onClick={open} aria-label={`Abrir sacola, ${count} ${count === 1 ? "item" : "itens"}`}>Sacola<span>{count}</span></button>
      <a className="nav-cta" href={waLink("Olá! Vim pelo site da Triccy e quero ver as peças.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </header>
  )
}

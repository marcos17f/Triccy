"use client"

import DockNav, { type DockTab } from "./DockNav"
import { waLink } from "@/data/catalog"
import { useCart } from "./Cart"

const m = (p: string) => `/media/${p}`
const TABS: DockTab[] = [
  {
    label: "Categorias",
    panel: {
      type: "split",
      items: [
        { title: "Blusas", desc: "Tricô leve e estruturado", href: "#categorias", img: m("blusas/001.webp") },
        { title: "Vestidos", desc: "Do dia à noite", href: "#categorias", img: m("vestidos/001.webp") },
        { title: "Conjuntos", desc: "Peças que combinam", href: "#categorias", img: m("conjuntos/001.webp") },
        { title: "Saias", desc: "Caimento e movimento", href: "#categorias", img: m("saias/001.webp") },
      ],
    },
  },
  {
    label: "Coleção",
    panel: {
      type: "cards",
      items: [
        { title: "Looks", desc: "Combinações prontas", href: "#looks", img: m("conjuntos/002.webp") },
        { title: "Arara", desc: "Tudo em um só lugar", href: "#arara", img: m("vestidos/002.webp") },
        { title: "Peças", desc: "Escolha a sua", href: "#pecas", img: m("blusas/002.webp") },
      ],
    },
  },
  { label: "A Triccy", href: "#dona" },
]

export default function Nav() {
  const { count, open } = useCart()
  return (
    <DockNav
      brand={{ label: "Triccy", href: "#topo" }}
      tabs={TABS}
      extra={<button type="button" className="dk-extra" onClick={open} aria-label={`Abrir sacola, ${count} ${count === 1 ? "item" : "itens"}`}>Sacola<span>{count}</span></button>}
      cta={{ label: "WhatsApp", href: waLink("Olá! Vim pelo site da Triccy e quero ver as peças."), external: true }}
    />
  )
}

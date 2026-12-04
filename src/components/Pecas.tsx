"use client"

import { useEffect, useMemo, useState } from "react"
import Media from "./Media"
import { categories, allProducts, brl, poster, waLink, type CategoryId } from "@/data/catalog"

const PAGE = 12

// Grade com abas por categoria. Passar o mouse mostra a 2ª foto; clicar abre o WhatsApp com o nome da peça.
export default function Pecas() {
  const [cat, setCat] = useState<CategoryId | "todas">("todas")
  const [shown, setShown] = useState(PAGE)

  // A lista gigante de categorias avisa qual aba abrir.
  useEffect(() => {
    const h = (e: Event) => { setCat((e as CustomEvent<CategoryId>).detail); setShown(PAGE) }
    addEventListener("triccy:cat", h)
    return () => removeEventListener("triccy:cat", h)
  }, [])

  const list = useMemo(() => allProducts.filter((p) => cat === "todas" || p.cat === cat), [cat])
  const count = (id: string) => allProducts.filter((p) => p.cat === id).length

  return (
    <section id="pecas" className="pecas">
      <h2>Pronta pra<br />arrasar</h2>
      <div className="tabs" role="tablist" aria-label="Categorias">
        {[{ id: "todas", label: "Tudo" }, ...categories].map((c) => (
          <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? "on" : ""} onClick={() => { setCat(c.id as CategoryId | "todas"); setShown(PAGE) }}>
            {c.label}<sup>{c.id === "todas" ? allProducts.length : count(c.id)}</sup>
          </button>
        ))}
      </div>
      <ul className="grid">
        {list.slice(0, shown).map((p) => (
          <li key={p.id}>
            <a data-cursor="Pedir" href={waLink(`Olá! Tenho interesse na ${p.name}${p.price ? ` (${brl(p.price)})` : ""}.`)} target="_blank" rel="noopener noreferrer">
              <div className="card-media">
                <Media src={p.imgs[0]} video={p.video} poster={p.video ? poster(p.video) : undefined} label={p.name} className="card-img a" />
                {p.imgs[1] && <Media src={p.imgs[1]} label="" className="card-img b" />}
                {p.soon && <em>Em breve</em>}
              </div>
              <h3>{p.name}</h3>
              <p><span>{p.sizes ?? ""}</span><b>{brl(p.price)}</b></p>
            </a>
          </li>
        ))}
      </ul>
      {shown < list.length && <button className="pill dark more" onClick={() => setShown((s) => s + PAGE)}>Ver mais ({list.length - shown})</button>}
    </section>
  )
}

"use client"

import { useState } from "react"
import Media from "./Media"
import { categories, products, brl, waLink, type CategoryId } from "@/data/catalog"

// Grade com abas por categoria; cada peça abre o WhatsApp já com o nome dela.
export default function Pecas() {
  const [cat, setCat] = useState<CategoryId | "todas">("todas")
  const list = products.filter((p) => cat === "todas" || p.cat === cat)

  return (
    <section id="pecas" className="pecas">
      <h2>Pronta pra<br />arrasar</h2>
      <div className="tabs" role="tablist" aria-label="Categorias">
        {[{ id: "todas", label: "Tudo" }, ...categories].map((c) => (
          <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? "on" : ""} onClick={() => setCat(c.id as CategoryId | "todas")}>
            {c.label}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="empty">Novidades chegando. Chame no WhatsApp e veja o que tem disponível.</p>
      ) : (
        <ul className="grid">
          {list.map((p) => (
            <li key={p.id}>
              <a href={waLink(`Olá! Tenho interesse na ${p.name}.`)} target="_blank" rel="noopener noreferrer">
                <Media src={p.media} video={p.video} label={p.name} className="card-img" />
                <h3>{p.name}</h3>
                <p><span>{p.sizes ?? ""}</span><b>{brl(p.price)}</b></p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

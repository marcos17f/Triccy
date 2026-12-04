"use client"

import { useRef, useState } from "react"
import Media from "./Media"
import { looks, byId, brl, waLink } from "@/data/catalog"

// "Compre o look": carrossel horizontal por snap + lista de peças e total à direita.
export default function Looks() {
  const track = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const look = looks[i]
  const pieces = look.pieces.map(byId)
  const total = pieces.reduce((s, p) => s + (p.price ?? 0), 0)
  const allPriced = pieces.every((p) => p.price != null)

  const go = (n: number) => {
    const k = (n + looks.length) % looks.length
    setI(k)
    const el = track.current?.children[k] as HTMLElement | undefined
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
  }

  const msg = `Olá! Quero o look ${look.title}: ${pieces.map((p) => p.name).join(" + ")}.`

  return (
    <section id="looks" className="looks">
      <div className="looks-head">
        <h2>A moda<br />é sua</h2>
        <aside aria-live="polite">
          <p className="eyebrow">Compre o look · {look.title}</p>
          <ul>
            {pieces.map((p) => (
              <li key={p.id}><span>{p.name}</span><b>{brl(p.price)}</b></li>
            ))}
          </ul>
          <p className="total"><span>Look completo</span><b>{allPriced ? brl(total) : "Consulte"}</b></p>
          <a className="pill dark" href={waLink(msg)} target="_blank" rel="noopener noreferrer">Pedir o look →</a>
        </aside>
      </div>
      <div className="looks-track" ref={track}>
        {looks.map((l, k) => (
          <button key={l.id} className={`look ${k === i ? "on" : ""}`} onClick={() => go(k)} aria-label={`Look ${l.title}`}>
            <Media src={l.media} label={`Look ${l.title}`} className="look-img" />
          </button>
        ))}
      </div>
      <div className="looks-ctrl">
        <button onClick={() => go(i - 1)} aria-label="Look anterior">←</button>
        <span>{String(i + 1).padStart(2, "0")} / {String(looks.length).padStart(2, "0")}</span>
        <button onClick={() => go(i + 1)} aria-label="Próximo look">→</button>
      </div>
    </section>
  )
}

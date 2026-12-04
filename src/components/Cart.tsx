"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { byId, brl, categoryLabel, cover, sizeOptions, waLink } from "@/data/catalog"

type Line = { id: string; size: string; qty: number }
type Ctx = {
  count: number
  add: (id: string, size?: string) => void
  addMany: (ids: string[]) => void
  open: () => void
}

const CartCtx = createContext<Ctx | null>(null)
export const useCart = () => {
  const c = useContext(CartCtx)
  if (!c) throw new Error("useCart fora do CartProvider")
  return c
}

const KEY = "triccy-cart"
const defaultSize = (id: string) => { const o = sizeOptions(byId(id)); return o.length === 1 ? o[0] : "" }

// Sacola sem pagamento: o pedido (peça, tamanho, quantidade e preço) vira uma mensagem pronta no WhatsApp da loja.
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([])
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [nome, setNome] = useState("")

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]") as Line[]
      // descarta peças que saíram do catálogo
      setLines(raw.filter((l) => { try { byId(l.id); return l.qty > 0 } catch { return false } }))
    } catch {}
    setLoaded(true)
  }, [])
  useEffect(() => { if (loaded) try { localStorage.setItem(KEY, JSON.stringify(lines)) } catch {} }, [lines, loaded])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    addEventListener("keydown", esc)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { removeEventListener("keydown", esc); document.body.style.overflow = prev }
  }, [open])

  const put = (ls: Line[], id: string, size: string) => {
    const i = ls.findIndex((l) => l.id === id && l.size === size)
    return i >= 0 ? ls.map((l, k) => (k === i ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { id, size, qty: 1 }]
  }
  const add = useCallback((id: string, size?: string) => { setLines((ls) => put(ls, id, size ?? defaultSize(id))); setOpen(true) }, [])
  const addMany = useCallback((ids: string[]) => { setLines((ls) => ids.reduce((a, id) => put(a, id, defaultSize(id)), ls)); setOpen(true) }, [])

  const setQty = (i: number, d: number) => setLines((ls) => ls.flatMap((l, k) => (k !== i ? [l] : l.qty + d > 0 ? [{ ...l, qty: l.qty + d }] : [])))
  const setSize = (i: number, size: string) =>
    setLines((ls) => {
      const me = ls[i]
      const j = ls.findIndex((l, k) => k !== i && l.id === me.id && l.size === size)
      // se já existe a mesma peça nesse tamanho, junta as quantidades
      if (j >= 0) return ls.flatMap((l, k) => (k === j ? [{ ...l, qty: l.qty + me.qty }] : k === i ? [] : [l]))
      return ls.map((l, k) => (k === i ? { ...l, size } : l))
    })

  const count = lines.reduce((s, l) => s + l.qty, 0)
  const view = useMemo(() => lines.map((l) => ({ ...l, p: byId(l.id) })), [lines])
  const total = view.reduce((s, l) => s + (l.p.price ?? 0) * l.qty, 0)
  const unpriced = view.some((l) => l.p.price == null)
  const missing = view.filter((l) => sizeOptions(l.p).length > 1 && !l.size)

  const message = () => {
    const rows = view.map((l, i) => {
      const un = l.p.price
      return `${i + 1}) ${l.qty}x ${l.p.name} (${categoryLabel(l.p.cat)})${l.size ? ` | Tam.: ${l.size}` : ""} | ${un != null ? `${brl(un)} un. = ${brl(un * l.qty)}` : "preço a combinar"}`
    })
    return [
      `Olá! Quero fazer este pedido pelo site da Triccy${nome.trim() ? ` (${nome.trim()})` : ""}:`,
      "",
      ...rows,
      "",
      `Total: ${brl(total)}${unpriced ? " + itens a combinar" : ""}`,
    ].join("\n")
  }

  return (
    <CartCtx.Provider value={{ count, add, addMany, open: () => setOpen(true) }}>
      {children}
      {open && <div className="bag-ov" onClick={() => setOpen(false)} aria-hidden />}
      <aside className={`bag ${open ? "on" : ""}`} role="dialog" aria-label="Sacola" aria-hidden={!open}>
        <header>
          <h2>Sua sacola <small>{count} {count === 1 ? "item" : "itens"}</small></h2>
          <button onClick={() => setOpen(false)} aria-label="Fechar sacola">×</button>
        </header>

        {view.length === 0 ? (
          <p className="bag-empty">Sua sacola está vazia. Escolha uma peça e ela aparece aqui.</p>
        ) : (
          <>
            <ul className="bag-list">
              {view.map((l, i) => {
                const opts = sizeOptions(l.p)
                const img = cover(l.p)
                return (
                  <li key={`${l.id}|${l.size}`}>
                    {img ? <img src={img} alt="" /> : <span className="ph-s" />}
                    <div>
                      <b>{l.p.name}</b>
                      <small>{categoryLabel(l.p.cat)}</small>
                      {opts.length > 1 ? (
                        <select value={l.size} onChange={(e) => setSize(i, e.target.value)} aria-label={`Tamanho de ${l.p.name}`} className={!l.size ? "need" : ""}>
                          <option value="">Escolha o tamanho</option>
                          {opts.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : <small>{l.size ? `Tamanho: ${l.size}` : "Tamanho: a combinar"}</small>}
                      <div className="bag-row">
                        <span className="qty">
                          <button onClick={() => setQty(i, -1)} aria-label="Diminuir quantidade">−</button>
                          <i aria-live="polite">{l.qty}</i>
                          <button onClick={() => setQty(i, 1)} aria-label="Aumentar quantidade">+</button>
                        </span>
                        <span>{l.p.price != null ? brl(l.p.price * l.qty) : "Consulte"}</span>
                      </div>
                    </div>
                    <button className="bag-x" onClick={() => setLines((ls) => ls.filter((_, k) => k !== i))} aria-label={`Remover ${l.p.name}`}>×</button>
                  </li>
                )
              })}
            </ul>
            <footer>
              <label className="sr" htmlFor="bag-nome">Seu nome</label>
              <input id="bag-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome (opcional)" autoComplete="given-name" />
              <p className="bag-total"><span>Total</span><b>{brl(total)}{unpriced && <small> + a combinar</small>}</b></p>
              {missing.length > 0 && <p className="bag-warn" role="alert">Escolha o tamanho de: {missing.map((l) => l.p.name).join(", ")}</p>}
              <a className={`pill dark ${missing.length ? "off" : ""}`} aria-disabled={missing.length > 0} href={missing.length ? undefined : waLink(message())} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (missing.length) e.preventDefault() }}>
                Finalizar pelo WhatsApp →
              </a>
              <p className="bag-note">Sem pagamento no site: o pedido vai pronto para a loja, que confirma estoque, frete e forma de pagamento.</p>
              <button className="bag-clear" onClick={() => setLines([])}>Esvaziar sacola</button>
            </footer>
          </>
        )}
      </aside>
    </CartCtx.Provider>
  )
}

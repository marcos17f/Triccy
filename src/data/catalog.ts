// Catálogo lido dos destaques do @triccytrico. Preço ausente = "consulte" (não inventar valores).
// Mídia: coloque o arquivo em public/media/<categoria>/ e preencha `media`; sem arquivo, o site mostra um bloco tonal.
export const WHATSAPP = "5517997721592"

export type CategoryId = "blusas" | "saias" | "calcas-shorts" | "conjuntos" | "vestidos" | "plus-size"

export const categories: { id: CategoryId; label: string }[] = [
  { id: "blusas", label: "Blusas" },
  { id: "saias", label: "Saias" },
  { id: "calcas-shorts", label: "Calças e Shorts" },
  { id: "conjuntos", label: "Conjuntos" },
  { id: "vestidos", label: "Vestidos" },
  { id: "plus-size", label: "Plus Size" },
]

export type Product = {
  id: string
  name: string
  cat: CategoryId
  price?: number
  sizes?: string
  media?: string
  video?: string
}

export const products: Product[] = [
  { id: "blusa-simara", name: "Blusa Simara", cat: "blusas", price: 269.9, sizes: "P/M/G" },
  { id: "camisa-cecilia", name: "Camisa Cecília", cat: "blusas", price: 289.9 },
  { id: "blusa-morgana", name: "Blusa Morgana", cat: "blusas", price: 229.9 },
  { id: "casaquinho-ana-clara", name: "Casaquinho Ana Clara", cat: "blusas", sizes: "P/M/G" },
]

// "Compre o look": cada look é um conjunto de peças do catálogo.
export const looks: { id: string; title: string; pieces: string[]; media?: string }[] = [
  { id: "look-cecilia", title: "Cecília", pieces: ["camisa-cecilia", "blusa-morgana"] },
  { id: "look-simara", title: "Simara", pieces: ["blusa-simara", "casaquinho-ana-clara"] },
  { id: "look-morgana", title: "Morgana", pieces: ["blusa-morgana", "blusa-simara"] },
]

export const byId = (id: string) => products.find((p) => p.id === id)!
export const brl = (n?: number) =>
  n == null ? "Consulte" : n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

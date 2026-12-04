// Catálogo lido dos destaques do @triccytrico (preço e tamanho vêm do texto escrito em cada story).
// Quando a mesma peça aparece com dois preços, vale o do story mais recente.
// Mídia: npm run ingest converte a pasta baixada em /public/media/<categoria>/NNN.webp (ordem do story).
export const WHATSAPP = "5517997721592"
export const INSTAGRAM = "https://www.instagram.com/triccytrico/"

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
  imgs: string[]
  video?: string
  soon?: boolean
}

const I = (dir: string, ...n: number[]) => n.map((i) => `/media/${dir}/${String(i).padStart(3, "0")}.webp`)
const B = (...n: number[]) => I("blusas", ...n)
const C = (...n: number[]) => I("calcas-shorts", ...n)
const J = (...n: number[]) => I("conjuntos", ...n)
const S = (...n: number[]) => I("saias", ...n)
const V = (...n: number[]) => I("vestidos", ...n)
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

export const slug = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

type Row = [name: string, cat: CategoryId, price: number | undefined, imgs: string[], sizes?: string]

const rows: Row[] = [
  // ---- Blusas, regatas e tops
  ["Blusa Simara", "blusas", 269.9, B(1), "P/M/G"],
  ["Regata Larissa", "blusas", 199.9, B(2)],
  ["Blusa Sharon", "blusas", 199.9, B(3)],
  ["Regata Marrie", "blusas", 179.9, B(4)],
  ["Top Lis", "blusas", 169.9, B(5), "M/G"],
  ["Camisa Fernanda", "blusas", 299.9, [...B(6), ...C(14)]],
  ["Blusa Ana Clara", "blusas", 249.9, B(7)],
  ["Camisa Cecília", "blusas", 289.9, B(8, 9)],
  ["Blusa Morgana", "blusas", 229.9, B(10)],
  ["Casaqueto Ana Clara", "blusas", 239.9, B(11, 12, 13), "P/M/G"],
  ["Top Keity", "blusas", 199.9, B(14, 15, 16), "P/M/G"],
  ["Blusa Isabela", "blusas", 219.9, B(17, 18), "M/G"],
  ["Blusa Lorrane", "blusas", 399.9, B(19, 20)],
  ["Top Renata", "blusas", 179.9, B(21, 44), "P/M/G"],
  ["Blusa Ray", "blusas", 199.9, B(22, 23, 24), "P/M/G"],
  ["Blusa Damy", "blusas", 289.9, B(25), "Tamanho único"],
  ["Blusa Fernanda", "blusas", 359.9, [...B(26, 27, 28, 29), ...S(2, 3, 4, 5, 6)], "Tamanho único"],
  ["Regata Dani", "blusas", 219.9, [...C(6), ...B(30)], "P/M"],
  ["Top Simone", "blusas", 139, [...B(31, 32), ...C(22)]],
  ["Blusa Lívia", "blusas", 228, [...B(33), ...C(23)]],
  ["Blusa Polo Drika", "blusas", 319, [...B(34, 35), ...C(25, 26)]],
  ["Blusa Vera", "blusas", 159.9, B(36), "Tamanho único"],
  ["Blusa Jéssica", "blusas", 189.9, B(37), "Tamanho único"],
  ["Blusa Poliane", "blusas", 228, B(38, 39), "P e G"],
  ["Blusa Pandora", "blusas", 239.9, B(40)],
  ["Blusa Paloma", "blusas", 228, B(41, 42), "P/M/G"],
  ["Blusa Camila", "blusas", 268, [...B(43), ...J(22)]],
  ["Top Carol", "blusas", 119.9, B(45, 46, 47, 48), "Tamanho único"],
  ["Peplum Tatiana", "blusas", 289.9, B(49, 50), "Tamanho único"],
  ["Blusa Maiara", "blusas", 245, [...C(9), ...S(17, 18)]],
  ["Blusa Jade", "blusas", 249.9, C(27)],
  ["Regata Leda", "blusas", 239.9, [...C(10), ...J(3)]],
  ["Regata Angélica", "blusas", 218, [...J(4), ...C(30)]],
  ["Regata Thamires", "blusas", 278, C(21)],
  ["Regata Lavínia", "blusas", 278, C(20)],
  ["Regata Verônica", "blusas", 269, C(29)],
  ["Top Dóris", "blusas", 199.9, C(3, 4), "M/G"],
  ["Top Rebeca", "blusas", 179.9, [...C(7), ...J(20)]],
  ["Casulo Marisa", "blusas", 239.9, C(8)],
  ["Body Aretuza", "blusas", 279.9, C(15)],

  // ---- Saias
  ["Saia Ramona", "saias", 299.9, S(12, 13, 1), "M/G"],
  ["Saia Fernanda", "saias", 579.9, S(2, 3, 4, 5, 6, 7), "Tamanho único"],
  ["Saia Sara", "saias", 349.9, S(27, 26, 8), "P/M/G"],
  ["Saia Júlia", "saias", 229.9, S(9), "Tamanho único"],
  ["Saia Marrie", "saias", 399.9, S(15, 16)],
  ["Saia Flora", "saias", 329.9, S(14), "M/G"],
  ["Saia Beatriz", "saias", 338, S(17, 18, 19)],
  ["Saia Thamires", "saias", 329.9, S(20)],
  ["Saia Isabela", "saias", 389.9, S(21, 22), "M/G"],
  ["Saia Ruthi", "saias", 449.9, S(23, 24), "P/M/G"],
  ["Saia Ana Clara", "saias", 399.9, S(25)],

  // ---- Calças, bermudas e shorts
  ["Calça Cecília", "calcas-shorts", 409, C(1, 2)],
  ["Bermuda Heloá", "calcas-shorts", 429.9, C(16, 17, 18, 19, 3, 4), "M/G"],
  ["Calça Simara", "calcas-shorts", 429.9, C(5, 28), "P/M/G"],
  ["Calça Jasmine", "calcas-shorts", 429.9, [...C(6, 7), ...J(21)], "P/M"],
  ["Calça Manoela", "calcas-shorts", 449.9, C(8)],
  ["Shorts Daiane", "calcas-shorts", 349, C(11, 9, 21, 25, 26), "P/M/G"],
  ["Bermuda Jordana", "calcas-shorts", 299.9, C(10)],
  ["Calça Fernanda", "calcas-shorts", 429.9, C(12, 13, 14)],
  ["Calça Aretuza", "calcas-shorts", 399.9, C(15)],
  ["Calça Valentina", "calcas-shorts", 449.9, C(30, 20), "P/M/G"],
  ["Shorts Thais", "calcas-shorts", 298, C(22, 23, 24)],
  ["Shorts Rebeca", "calcas-shorts", 298, C(27)],
  ["Calça Agnes", "calcas-shorts", 438, C(29)],
  ["Shorts Pandora", "calcas-shorts", 189.9, C(31)],
  ["Calça Kaila", "calcas-shorts", 399, C(32)],
  ["Calça Nicole", "calcas-shorts", 388, C(33, 34, 35)],
  ["Calça Zoe", "calcas-shorts", 399.9, B(22), "P/M/G"],

  // ---- Conjuntos
  ["Coordenado Ray/Zoe", "conjuntos", 669.8, J(2)],
  ["Conjunto Mayte", "conjuntos", 799.9, J(5), "Tamanho único"],
  ["Conjunto Luana", "conjuntos", 679.9, J(6, 7, 8), "M/G"],
  ["Conjunto Saia e Regata Júlia", "conjuntos", 339.9, [...J(9), ...S(11)], "Tamanho único"],
  ["Conjunto Saia Júlia e Regata Juliana", "conjuntos", 329.9, [...J(10), ...S(10)], "Tamanho único"],
  ["Coordenado Cecília", "conjuntos", 699.9, J(11, 12, 13), "P/M/G"],
  ["Coordenado Isabela", "conjuntos", undefined, J(14)],
  ["Coordenado Lorrane", "conjuntos", 799.8, J(15, 16)],
  ["Coordenado Ana Clara", "conjuntos", 649.9, J(17, 18, 19), "P/M/G"],

  // ---- Vestidos
  ["Vestido Gabrielly", "vestidos", 399.9, V(1), "Tamanho único"],
  ["Vestido Dóris", "vestidos", 399.9, V(2, 3), "M/G"],
  ["Vestido Érica", "vestidos", 299.9, V(4)],
  ["Vestido Cecília", "vestidos", 399.9, V(5)],
  ["Vestido Paola", "vestidos", 639, V(6)],
  ["Vestido Carol", "vestidos", 549.9, V(7, 8, 9), "M/G"],
  ["Vestido Sol", "vestidos", 429.9, V(10, 11, 12, 13, 14, 15), "M/G"],
  ["Vestido Andiara", "vestidos", 749.9, V(16), "Tamanho único"],
  ["Vestido Zoraide", "vestidos", 429.9, V(17, 18), "M e G"],
  ["Vestido Martina", "vestidos", 459.9, V(19), "Tamanho único"],
  ["Vestido Fiorella", "vestidos", 418, V(20), "Tamanho único"],
  ["Vestido Aide", "vestidos", 489.9, V(21, 22), "M/G"],
  ["Vestido Pamela", "vestidos", 499.9, V(23, 24), "M/G"],
  ["Vestido Aura", "vestidos", 399.9, V(25, 26), "Tamanho único"],
]

export const products: Product[] = [
  ...rows.map(([name, cat, price, imgs, sizes]) => ({ id: slug(name), name, cat, price, sizes, imgs })),
  // Lançamento em vídeo (stories "Coming soon"): 6 cores da mesma blusa.
  { id: "blusa-rosa", name: "Blusa Rosa", cat: "blusas", price: 259.9, sizes: "Tamanho único", imgs: I("blusas", ...[]), video: "/media/blusas/v01.mp4", soon: true },
]

// Plus Size: só há vídeos no destaque; sem nome nem preço nos vídeos, então o preço é "Consulte".
export const plusSizeVideos = range(1, 3).map((n) => ({
  id: `plus-size-${n}`,
  name: `Plus Size · seleção ${n}`,
  cat: "plus-size" as const,
  imgs: [] as string[],
  video: `/media/plus-size/v${String(n).padStart(2, "0")}.mp4`,
}))
export const allProducts: Product[] = [...products, ...plusSizeVideos]

// "P/M/G" -> ["P","M","G"]; "M e G" -> ["M","G"]; "Tamanho único" -> ["Único"]; sem tamanho informado -> [] (a combinar).
export const sizeOptions = (p: Product): string[] => {
  if (!p.sizes) return []
  if (/único/i.test(p.sizes)) return ["Único"]
  return p.sizes.split(/\s*(?:\/|\be\b)\s*/).filter(Boolean)
}
export const categoryLabel = (c: CategoryId) => categories.find((x) => x.id === c)!.label
export const cover = (p: Product) => p.imgs[0] ?? (p.video ? p.video.replace(/\.mp4$/, ".webp") : undefined)

export const byId = (id: string) => allProducts.find((p) => p.id === id)!
export const poster = (src: string) => src.replace(/\.mp4$/, ".webp")
export const brl = (n?: number) => (n == null ? "Consulte" : n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }))
export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

// "Compre o look": looks que a própria Triccy montou nos stories.
export const looks: { id: string; title: string; cover: string; pieces: string[] }[] = [
  { id: "cecilia", title: "Cecília", cover: J(12)[0], pieces: ["camisa-cecilia", "calca-cecilia"] },
  { id: "fernanda", title: "Fernanda", cover: S(2)[0], pieces: ["blusa-fernanda", "saia-fernanda"] },
  { id: "marrie", title: "Marrie", cover: B(4)[0], pieces: ["regata-marrie", "saia-marrie"] },
  { id: "heloa", title: "Heloá", cover: C(3)[0], pieces: ["top-doris", "bermuda-heloa"] },
  { id: "daiane", title: "Daiane", cover: C(9)[0], pieces: ["blusa-maiara", "shorts-daiane"] },
  { id: "thais", title: "Thais", cover: C(22)[0], pieces: ["top-simone", "shorts-thais"] },
  { id: "leda", title: "Leda", cover: J(3)[0], pieces: ["regata-leda", "bermuda-jordana"] },
  { id: "aretuza", title: "Aretuza", cover: C(15)[0], pieces: ["body-aretuza", "calca-aretuza"] },
  { id: "angelica", title: "Angélica", cover: J(4)[0], pieces: ["regata-angelica", "saia-sara"] },
]

// Fotos de campanha (posts do feed sem texto); a lista fica em campanha.json, lida também por scripts/ingest.mjs.
import campanhaIdx from "./campanha.json"
export const campanha = (campanhaIdx as number[]).map((n) => `/media/posts/${String(n).padStart(3, "0")}.webp`)

export const elasUsam = range(1, 14).map((n) => `/media/elas-usam/${String(n).padStart(3, "0")}.webp`)
export const provadores = range(1, 16).map((n) => `/media/provadores/v${String(n).padStart(2, "0")}.mp4`)
export const heroReels = ["r37", "r41", "r43", "r47"].map((r) => `/media/reels/${r}.mp4`)

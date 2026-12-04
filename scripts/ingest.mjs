// Converte a mídia baixada do Instagram em arquivos leves para o site.
// Uso: node scripts/ingest.mjs "<pasta destaques>"   (pode rodar de novo; sobrescreve)
// Saída: public/media/<categoria>/NNN.webp (fotos, ordem = ordem cronológica do story) e vNN.mp4 + vNN.jpg (vídeos).
import { execFileSync } from "node:child_process"
import { readdirSync, readFileSync, mkdirSync, existsSync } from "node:fs"
import { join } from "node:path"

const src = process.argv[2]
if (!src) throw new Error("Passe a pasta 'destaques' como argumento")

// Posts do feed escolhidos à mão (fotos de campanha sem texto). Número = posição na lista ordenada de ../posts/*.jpg.
// Se uma foto tem versão em ../limpas/posts/ (mesmo nome), usa a limpa.
const CAMPANHA = JSON.parse(readFileSync(join("src", "data", "campanha.json"), "utf8"))
function ingestPosts() {
  const posts = join(src, "..", "posts")
  if (existsSync(posts)) {
    const out = join("public", "media", "posts")
    mkdirSync(out, { recursive: true })
    const files = readdirSync(posts).filter((f) => /\.jpe?g$/i.test(f)).sort()
    for (const n of CAMPANHA) {
      const f = files[n - 1]
      if (!f) continue
      const clean = join(posts, "..", "limpas", "posts", f)
      ff("-i", existsSync(clean) ? clean : join(posts, f), "-vf", "scale='min(1000,iw)':-2", "-c:v", "libwebp", "-quality", "80", join(out, `${String(n).padStart(3, "0")}.webp`))
    }
    console.log(`posts: ${CAMPANHA.length} fotos de campanha`)
  }
}

const slug = { Blusas: "blusas", "Calças_Shorts": "calcas-shorts", Conjuntos: "conjuntos", Saias: "saias", Vestidos: "vestidos", "Elas usam!": "elas-usam", "Plus Size": "plus-size", "Provadores ✨": "provadores" }
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit" })

for (const dir of readdirSync(src)) {
  const cat = slug[dir]
  if (!cat) continue
  const out = join("public", "media", cat)
  mkdirSync(out, { recursive: true })
  const files = readdirSync(join(src, dir)).sort()
  let i = 0, v = 0
  for (const f of files) {
    // Versão limpa (sem nome/preço escrito na foto) tem o mesmo nome em ../limpas/destaques/<pasta>/ e tem prioridade.
    const clean = join(src, "..", "limpas", "destaques", dir, f)
    const from = existsSync(clean) ? clean : join(src, dir, f)
    if (/\.jpe?g$/i.test(f)) {
      i++
      ff("-i", from, "-vf", "scale='min(900,iw)':-2", "-c:v", "libwebp", "-quality", "80", join(out, `${String(i).padStart(3, "0")}.webp`))
    } else if (/\.mp4$/i.test(f)) {
      v++
      const n = String(v).padStart(2, "0")
      // sem áudio (autoplay mudo), 720 de largura, faststart para tocar antes de baixar tudo
      ff("-i", from, "-an", "-vf", "scale='min(720,iw)':-2", "-c:v", "libx264", "-crf", "28", "-preset", "slow", "-movflags", "+faststart", "-pix_fmt", "yuv420p", join(out, `v${n}.mp4`))
      ff("-ss", "0.5", "-i", from, "-frames:v", "1", "-vf", "scale=540:-2", "-c:v", "libwebp", "-quality", "75", join(out, `v${n}.webp`))
    }
  }
  console.log(`${cat}: ${i} fotos, ${v} vídeos`)
}

ingestPosts()

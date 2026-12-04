// Foto/vídeo da peça; sem arquivo, mostra um bloco tonal com o nome (placeholder até chegarem os originais).
export default function Media({ src, video, label, className = "" }: { src?: string; video?: string; label: string; className?: string }) {
  if (video) return <video className={className} src={video} poster={src} muted loop playsInline autoPlay preload="metadata" aria-label={label} />
  if (src) return <img className={className} src={src} alt={label} loading="lazy" draggable={false} />
  return <div className={`ph ${className}`} role="img" aria-label={label}><span>{label}</span></div>
}

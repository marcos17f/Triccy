"use client"

import { useState } from "react"
import { waLink } from "@/data/catalog"

export default function Footer() {
  const [nome, setNome] = useState("")
  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const n = nome.trim()
    window.open(waLink(`Olá! ${n ? `Sou ${n}. ` : ""}Quero receber os lançamentos da Triccy.`), "_blank", "noopener,noreferrer")
  }
  return (
    <footer className="foot">
      <div className="foot-main">
        <h2>Peça nova?<br />Você sabe antes.</h2>
        <form onSubmit={enviar}>
          <p>Receba os lançamentos direto no WhatsApp.</p>
          <label className="sr" htmlFor="nome">Seu nome</label>
          <input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" autoComplete="given-name" />
          <button className="pill" type="submit">Quero receber →</button>
        </form>
        <nav aria-label="Rodapé">
          <b>Loja</b>
          <a href="#looks">Looks</a><a href="#arara">Arara</a><a href="#pecas">Peças</a>
          <b>Ajuda</b>
          <a href={waLink("Olá! Tenho uma dúvida sobre tamanhos.")} target="_blank" rel="noopener noreferrer">Tamanhos</a>
          <a href={waLink("Olá! Tenho uma dúvida sobre entrega.")} target="_blank" rel="noopener noreferrer">Entrega</a>
          <b>Siga</b>
          <a href="https://www.instagram.com/triccytrico/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
      </div>
      <div className="foot-bar">
        <span>© {new Date().getFullYear()} Triccy · São José do Rio Preto, SP · Enviamos para todo o Brasil</span>
        <a href="#topo">Voltar ao topo ↑</a>
      </div>
    </footer>
  )
}

import { useState } from "react"
import css from "./projetos.module.css"

// Troque imagens, textos e preencha os links
const projetos = [
  { nome: "ABCS Informática", img: "abcs.png", resumo: "Sistemas, suporte e equipamentos para empresas.", link: "" },
  { nome: "Capoeira Art Vida", img: "capoeira.png", resumo: "Tradição que ganha vida no digital.", link: "" },
  { nome: "Otte Citrus", img: "otte.png", resumo: "Presença digital para o mundo dos citros.", link: "" },
  { nome: "Ourus Digital", img: "ourus.png", resumo: "Tecnologia que conecta marcas e pessoas.", link: "" },
]

function Card({ nome, img, resumo, link }) {
  const [virado, setVirado] = useState(false)
  return (
    <article className={`${css.card} ${virado ? css.virado : ""}`} tabIndex={0}
      onClick={() => setVirado(!virado)}
      onKeyDown={(e) => e.key === "Enter" && setVirado(!virado)}>
      <div className={css.miolo}>
        <div className={css.face}>
          <h3>{nome}</h3>
          <img src={`/img/projetos/${img}`} alt={`Tela do projeto ${nome}`} loading="lazy" decoding="async" />
        </div>
        <div className={`${css.face} ${css.verso}`}>
          <h3>{nome}</h3>
          <p>{resumo}</p>
          {link && <a href={link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Ver projeto</a>}
        </div>
      </div>
    </article>
  )
}

export default function Projetos() {
  return (
    <section id="projetos" className={css.secao}>
      <h2>Soluções reais desenvolvidas com <span>tecnologia e estratégia</span></h2>
      <p>Cada projeto foi pensado para resolver problemas de forma prática, com código limpo, design funcional e foco em resultado.</p>
      <div className={css.grade}>{projetos.map((p) => <Card key={p.nome} {...p} />)}</div>
    </section>
  )
}

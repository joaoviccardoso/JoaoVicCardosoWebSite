import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Modelo3D from "../../../../../Componentes/Modelo3D"
import imgUiUx from "../../../../../assets/ui-ux.svg"
import imgBootstrap from "../../../../../assets/bootstrap.svg"
import imgFigma from "../../../../../assets/figma.svg"
import imgGitHub from "../../../../../assets/github.svg"
import css from "./tecnologias.module.css"

gsap.registerPlugin(ScrollTrigger)

const techs = [
  { nome: "HTML", modelo: "html" },
  { nome: "CSS", modelo: "css" },
  { nome: "JS", modelo: "js" },
  { nome: "React.js", modelo: "react" },
  { nome: "Node", modelo: "node" },
  { nome: "TS", modelo: "ts" },
  { nome: "MongoDB", modelo: "mongodb" },
  { nome: "UI/UX", img: imgUiUx },
  { nome: "Bootstrap", img: imgBootstrap },
  { nome: "Figma", img: imgFigma },
  { nome: "GitHub", img: imgGitHub },
]

export default function Tecnologias() {
  const secao = useRef(null)
  const trilho = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const itens = trilho.current.children
      gsap.to(trilho.current, {
        x: () => -(trilho.current.scrollWidth - window.innerWidth),
        y: () => -(itens[itens.length - 1].offsetTop - itens[0].offsetTop),
        ease: "none",
        scrollTrigger: {
          trigger: secao.current,
          start: "top top",
          end: () => `+=${trilho.current.scrollWidth}`,
          pin: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="tecnologias" ref={secao} className={css.secao}>
      <header className={css.titulo}>
        <h2>Habilidades técnicas</h2>
        <p>Tecnologias e ferramentas que utilizo para criar experiências digitais.</p>
      </header>
      <ul ref={trilho} className={css.trilho}>
        {techs.map(({ nome, modelo, img }, i) => (
          <li key={nome} className={css.item} style={{ "--i": i }}>
            <h3>{nome}</h3>
            {modelo
              ? <Modelo3D url={`/models/${modelo}.glb`} className={css.icone} />
              : <img src={img} alt="" loading="lazy" decoding="async" className={css.icone} />}
          </li>
        ))}
      </ul>
    </section>
  )
}
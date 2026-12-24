import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Modelo3D from "../../../../../Componentes/Modelo3D"
import css from "./hero.module.css"
gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const raiz = useRef()
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(raiz)
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = { trigger: raiz.current, start: "top top", end: "bottom top", scrub: true }
      gsap.to(`.${css.texto}`, { yPercent: 40, opacity: 0, ease: "none", scrollTrigger })
      gsap.to(`.${css.figura}`, { yPercent: 18, scale: 0.9, ease: "none", scrollTrigger })
    })
    return () => mm.revert()
  }, [])
  return (
    <section id="inicio" ref={raiz} className={css.hero}>
      <div className={css.texto}>
        <p className={css.cargo}>Desenvolvedor web</p>
        <h1>Transformando ideias em <span>experiências digitais.</span></h1>
        <p>Sou desenvolvedor web apaixonado por tecnologia, design e inovação. Desenvolvo experiências digitais modernas, funcionais e intuitivas, unindo criatividade e tecnologia para transformar ideias em soluções reais.</p>
        <span className={css.sombra}>
          <a className={css.botao} href="#contato">Comece seu projeto hoje</a>
        </span>
      </div>
      <div className={css.figura}>
        <Modelo3D url="/models/codigo.glb" className={css.modelo} animar />
      </div>
    </section>
  )
}

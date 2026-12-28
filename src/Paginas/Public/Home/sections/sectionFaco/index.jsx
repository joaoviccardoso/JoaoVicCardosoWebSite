import { useEffect, useRef, useState } from "react"
import MeusContato from "../../../Contato/sections/sectionContato"
import Formulario from "../../../Contato/sections/sectionForm"
import css from "./faco.module.css"

const servicos = [
  ["Sites institucionais", "Sua presença digital com identidade."],
  ["Landing pages", "Páginas focadas em conversão."],
  ["Sistemas web", "Sob medida para o seu processo."],
  ["Dashboards", "Seus dados fáceis de acompanhar."],
  ["Interfaces e UX", "Design que as pessoas entendem."],
]

export default function Faco() {
  const [ativo, setAtivo] = useState(0)
  const [perto, setPerto] = useState(false)
  const secao = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setPerto(true); io.disconnect() }
    }, { rootMargin: "400px" })
    io.observe(secao.current)
    return () => io.disconnect()
  }, [])
  return (
    <div className={css.fundo}>
      <section ref={secao} id="servicos" className={css.faco}>
        <h2>O que <span>eu faço</span></h2>
        <p className={css.intro}>Desenvolvimento de sites, landing pages, sistemas web, dashboards e soluções personalizadas.</p>
        <div className={css.acordeao}>
          {servicos.map(([titulo, texto], i) => (
            <button key={titulo} type="button" aria-expanded={ativo === i}
              className={`${css.painel} ${ativo === i ? css.ativo : ""}`}
              style={perto ? { backgroundImage: `linear-gradient(transparent,#03160fee),url(/img/servicos/${i + 1}.jpg)` } : undefined}
              onClick={() => setAtivo(i)} onMouseEnter={() => setAtivo(i)} onFocus={() => setAtivo(i)}>
              <strong>{titulo}</strong>
              <span>{texto}</span>
            </button>
          ))}
        </div>
      </section>
      <section id="contato" className={css.contato}>
        <div className={css.info}><MeusContato /></div>
        <div className={css.form}><Formulario /></div>
      </section>
    </div>
  )
}

import { useEffect, useRef, useState } from "react"
import MeusContato from "../../../Contato/sections/sectionContato"
import Formulario from "../../../Contato/sections/sectionForm"
import css from "./faco.module.css"
import imgSites from "/src/assets/01_sites_institucionais.png"
import imgLanding from "/src/assets/02_landing_pages.png"
import imgSistemas from "/src/assets/03_sistemas_web.png"
import imgDashboards from "/src/assets/04_dashboards.png"
import imgUx from "/src/assets/05_interfaces_ux_ui.png"

// Cada serviço carrega a própria imagem: a ordem da lista não troca as imagens
const servicos = [
  ["Sites institucionais", "Sua presença digital com identidade.", imgSites],
  ["Landing pages", "Páginas focadas em conversão.", imgLanding],
  ["Sistemas web", "Sob medida para o seu processo.", imgSistemas],
  ["Dashboards", "Seus dados fáceis de acompanhar.", imgDashboards],
  ["Interfaces e UX", "Design que as pessoas entendem.", imgUx],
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
          {servicos.map(([titulo, texto, imagem], i) => (
            <button key={titulo} type="button" aria-expanded={ativo === i}
              className={`${css.painel} ${ativo === i ? css.ativo : ""}`}
              style={perto ? { "--imagem": `url("${imagem}")` } : undefined}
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
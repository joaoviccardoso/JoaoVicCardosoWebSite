import { ScrollTrigger } from "gsap/ScrollTrigger"
import joao from "../../../../../assets/joao.png"
import css from "./sobre.module.css"

const itens = [
  ["01 / PROCESSO", "Do planejamento à entrega.", "Sou desenvolvedor, focado em criar soluções eficientes, aprimorar minhas habilidades e acompanhar a evolução da tecnologia."],
  ["02 / DESIGN", "Design e experiência", "Interfaces modernas, intuitivas e responsivas, onde estética e usabilidade trabalham juntas."],
  ["03 / TECNOLOGIA", "Desenvolvimento e evolução", "Código bem estruturado, performance e atenção aos detalhes para entregar experiências de qualidade."],
]

// Contornos desenhados nas coordenadas da imagem de referência
const baloes = [
  "M96 20H350V221H365L338 262L311 221H69V53Z",
  "M670 264H923L950 297V464H670V337L632 300L670 275Z",
  "M96 394H350V535L389 560L350 587V594H69V427Z",
]

export default function Sobre() {
  return (
    <section id="sobre" className={css.secao}>
      <h2>Além do código, <span>existe uma história.</span></h2>
      <p className={css.intro}>Sou desenvolvedor, focado em criar soluções eficientes, aprimorar minhas habilidades e acompanhar a evolução da tecnologia.</p>
      <div className={css.palco}>
        <img className={css.foto} src={joao} alt="Foto de João" decoding="async" onLoad={() => ScrollTrigger.refresh()} />

        <svg className={css.molduras} viewBox="68 18 884 624" aria-hidden="true">
          {baloes.map((d) => <path key={d} className={css.contorno} d={d} />)}
          <path className={css.detalhe} d="M82 57L102 33H119 M79 184V207L86 212H104 M901 276H917L937 300 M941 427V450L934 455H915 M82 431L102 407H119 M79 558V581L86 586H104" />
          <path className={css.tracejado} d="M297 35H328 M692 278H723 M297 409H328" />
        </svg>

        {itens.map(([rotulo, titulo, texto]) => (
          <div key={rotulo} className={css.balao}>
            <span>{rotulo}</span>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
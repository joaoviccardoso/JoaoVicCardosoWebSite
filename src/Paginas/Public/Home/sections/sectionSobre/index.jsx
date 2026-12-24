import { ScrollTrigger } from "gsap/ScrollTrigger"
import css from "./sobre.module.css"

const itens = [
  ["Do planejamento à entrega.", "Sou desenvolvedor, focado em criar soluções eficientes, aprimorar minhas habilidades e acompanhar a evolução da tecnologia."],
  ["Design e experiência", "Interfaces modernas, intuitivas e responsivas, onde estética e usabilidade trabalham juntas."],
  ["Desenvolvimento e evolução", "Código bem estruturado, performance e atenção aos detalhes para entregar experiências de qualidade."],
]

export default function Sobre() {
  return (
    <section id="sobre" className={css.secao}>
      <h2>Além do código, existe uma história.</h2>
      <p>Sou desenvolvedor, focado em criar soluções eficientes, aprimorar minhas habilidades e acompanhar a evolução da tecnologia.</p>
      <div className={css.palco}>
        <img className={css.foto} src=".\assets\joao.png" alt="Foto de João" decoding="async" onLoad={() => ScrollTrigger.refresh()} />
        {itens.map(([titulo, texto]) => (
          <div key={titulo} className={css.balao}><h3>{titulo}</h3><p>{texto}</p></div>
        ))}
      </div>
    </section>
  )
}

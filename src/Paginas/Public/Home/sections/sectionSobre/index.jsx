import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import joao from "../../../../../assets/joao.png"
import css from "./sobre.module.css"

gsap.registerPlugin(ScrollTrigger)

const itens = [
  ["01 / PROCESSO", "Do planejamento à entrega.", "Sou desenvolvedor, focado em criar soluções eficientes, aprimorar minhas habilidades e acompanhar a evolução da tecnologia."],
  ["02 / DESIGN", "Design e experiência", "Interfaces modernas, intuitivas e responsivas, onde estética e usabilidade trabalham juntas."],
  ["03 / TECNOLOGIA", "Desenvolvimento e evolução", "Código bem estruturado, performance e atenção aos detalhes para entregar experiências de qualidade."],
]

// Contornos desenhados nas coordenadas da imagem de referência
const molduras = [
  {
    contorno: "M96 20H350V221H365L338 262L311 221H69V53Z",
    detalhe: "M82 57L102 33H119 M79 184V207L86 212H104",
    tracejado: "M297 35H328",
  },
  {
    contorno: "M670 264H923L950 297V464H670V337L632 300L670 275Z",
    detalhe: "M901 276H917L937 300 M941 427V450L934 455H915",
    tracejado: "M692 278H723",
  },
  {
    contorno: "M96 394H350V535L389 560L350 587V594H69V427Z",
    detalhe: "M82 431L102 407H119 M79 558V581L86 586H104",
    tracejado: "M297 409H328",
  },
]

// Posições fixas (calculadas uma vez): não mudam a cada render
const criarParticulas = (total, semente) =>
  Array.from({ length: total }, (_, i) => {
    const n = i + semente
    return {
      left: `${(n * 61.8) % 100}%`,
      top: `${(n * 38.7 + i * 7) % 92}%`,
      animationDuration: `${5 + (n % 5)}s`,
      animationDelay: `-${n % 7}s`,
    }
  })

const fundo = criarParticulas(16, 3)
const frente = criarParticulas(10, 11)

export default function Sobre() {
  const secao = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(secao)
      const [palco] = q(`.${css.palco}`)
      const camadas = q(`.${css.camada}`)
      const mm = gsap.matchMedia()

      mm.add(
        {
          desktop: "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 760px) and (prefers-reduced-motion: no-preference)",
        },
        ({ conditions }) => {
          const inicio = { autoAlpha: 0, y: conditions.mobile ? 24 : 48 }
          const fim = { autoAlpha: 1, y: 0, ease: "power2.out" }

          if (conditions.desktop) {
            // Uma linha do tempo: um balão de cada vez
            const tl = gsap.timeline({
              scrollTrigger: { trigger: palco, start: "top 75%", end: "center 45%", scrub: 0.6 },
            })
            camadas.forEach((camada) => tl.fromTo(camada, inicio, fim))
          } else {
            // Empilhados: cada balão entra quando chega na tela
            camadas.forEach((camada) =>
              gsap.fromTo(camada, inicio, {
                ...fim,
                scrollTrigger: { trigger: camada, start: "top 92%", end: "top 70%", scrub: 0.4 },
              })
            )
          }

          // Parallax: as duas profundidades descem em ritmos diferentes
          const forca = conditions.mobile ? 0.5 : 1
          q(`.${css.particulas}`).forEach((grupo, i) => {
            gsap.fromTo(grupo, { y: -30 * (i + 1) * forca }, {
              y: 40 * (i + 1) * forca,
              ease: "none",
              scrollTrigger: { trigger: palco, start: "top bottom", end: "bottom top", scrub: true },
            })
          })
        }
      )

      // Pausa a flutuação quando a seção sai da tela
      ScrollTrigger.create({
        trigger: palco,
        start: "top bottom",
        end: "bottom top",
        toggleClass: css.ativo,
      })
    }, secao)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={secao} id="sobre" className={css.secao}>
      <h2>Além do código, <span>existe uma história.</span></h2>
      <p className={css.intro}>Sou desenvolvedor, focado em criar soluções eficientes, aprimorar minhas habilidades e acompanhar a evolução da tecnologia.</p>
      <div className={css.palco}>
        <div className={css.retrato}>
          {[fundo, frente].map((grupo, i) => (
            <div key={i} className={css.particulas} aria-hidden="true">
              {grupo.map((estilo, j) => <i key={j} style={estilo} />)}
            </div>
          ))}
          <img className={css.foto} src={joao} alt="Foto de João" decoding="async" onLoad={() => ScrollTrigger.refresh()} />
        </div>

        {itens.map(([rotulo, titulo, texto], i) => (
          // Moldura e texto na mesma camada: um único transform move os dois juntos
          <div key={rotulo} className={css.camada}>
            <svg className={css.molduras} viewBox="68 18 884 624" aria-hidden="true">
              <path className={css.contorno} d={molduras[i].contorno} />
              <path className={css.detalhe} d={molduras[i].detalhe} />
              <path className={css.tracejado} d={molduras[i].tracejado} />
            </svg>
            <div className={css.balao}>
              <span>{rotulo}</span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
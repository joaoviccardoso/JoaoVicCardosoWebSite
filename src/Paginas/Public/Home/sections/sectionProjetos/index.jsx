import { useEffect, useState } from "react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { buildImageUrl } from "../../../../../Utils/buildImagens"
import imgHtml from "../../../../../assets/html.svg"
import imgCss from "../../../../../assets/css.svg"
import imgJs from "../../../../../assets/js.svg"
import imgReact from "../../../../../assets/react.svg"
import imgNode from "../../../../../assets/node.svg"
import imgUiUx from "../../../../../assets/ui-ux.svg"
import imgBootstrap from "../../../../../assets/bootstrap.svg"
import imgFigma from "../../../../../assets/figma.svg"
import imgGitHub from "../../../../../assets/github.svg"
import css from "./projetos.module.css"

const BASE_URL = import.meta.env.VITE_API_URL

const ICONES = {
  html: imgHtml, css: imgCss, js: imgJs, javascript: imgJs, react: imgReact,
  node: imgNode, nodejs: imgNode, "ui-ux": imgUiUx, uiux: imgUiUx,
  bootstrap: imgBootstrap, figma: imgFigma, github: imgGitHub,
}

function normalizar(p) {
  return {
    id: p._id,
    nome: p.nomeCompleto,
    resumo: p.descricaoCurta,
    imagem: p.imagemPrincipal && buildImageUrl(p.imagemPrincipal),
    objetivo: p.motivoDoProjeto,
    tecnologias: p.tecnologias ?? [],
    link: p.linkProjetoOnline?.trim(),
    github: p.linkProjetoGitHub?.trim(),
    // Campos novos (opcionais): só aparecem quando a API enviar
    status: p.status,
    ano: p.ano,
    papel: p.meuPapel,
    destaques: p.destaques ?? [],
  }
}

function Tecnologia({ valor }) {
  // Aceita "react", "React" ou "react.svg"
  const nome = valor.split("/").pop().replace(/\.\w+$/, "")
  const icone = ICONES[nome.toLowerCase().replace(/[.\s]/g, "")]
  return (
    <li>
      {icone && <img src={icone} alt="" />}
      {nome}
    </li>
  )
}

function Dica({ texto }) {
  return (
    <span className={css.dica} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 1 1-2.6-6.4" />
        <path d="M21 3v6h-6" />
      </svg>
      {texto}
    </span>
  )
}

function Card({ numero, nome, resumo, imagem, objetivo, tecnologias, link, github, status, ano, papel, destaques }) {
  const [virado, setVirado] = useState(false)
  const alternar = () => setVirado((v) => !v)
  const mouse = (valor) => (e) => e.pointerType === "mouse" && setVirado(valor)

  return (
    <article
      className={`${css.card} ${virado ? css.virado : ""}`}
      tabIndex={0}
      aria-label={`${nome}. Pressione Enter para virar o card.`}
      onPointerEnter={mouse(true)}
      onPointerLeave={mouse(false)}
      // No mouse o hover já vira; o clique só alterna em toque
      onClick={(e) => e.nativeEvent.pointerType !== "mouse" && alternar()}
      onFocus={(e) => e.target === e.currentTarget && e.target.matches(":focus-visible") && setVirado(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setVirado(false)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          alternar()
        }
        if (e.key === "Escape") setVirado(false)
      }}
    >
      <div className={css.miolo}>
        <div className={`${css.face} ${css.frente}`} aria-hidden={virado}>
          <span className={css.numero}>{numero}</span>
          <h3 className={css.titulo}>{nome}</h3>
          <div className={css.tela}>
            {imagem && <img src={imagem} width="340" height="470" alt={`Tela do projeto ${nome}`} loading="lazy" decoding="async" />}
          </div>
          <Dica texto="Toque para virar" />
          <div className={css.legenda}>
            <span className={css.corte} aria-hidden="true" />
            <span className={css.anel} aria-hidden="true" />
            <p>{resumo}</p>
          </div>
        </div>

        <div className={`${css.face} ${css.verso}`} aria-hidden={!virado}>
          <header className={css.cabecalho}>
            <h3>{nome}</h3>
            {(status || ano) && (
              <div className={css.meta}>
                {status && <span className={css.status}>{status}</span>}
                {ano && <span>{ano}</span>}
              </div>
            )}
          </header>

          <p className={css.descricao}>{resumo}</p>

          {papel && (
            <section>
              <h4>Meu papel</h4>
              <p>{papel}</p>
            </section>
          )}
          {objetivo && (
            <section>
              <h4>Objetivo</h4>
              <p className={css.objetivo}>{objetivo}</p>
            </section>
          )}
          {destaques.length > 0 && (
            <section>
              <h4>Destaques</h4>
              <ul className={css.destaques}>
                {destaques.slice(0, 3).map((d) => <li key={d}>{d}</li>)}
              </ul>
            </section>
          )}
          {tecnologias.length > 0 && (
            <section>
              <h4>Tecnologias</h4>
              <ul className={css.stack}>
                {tecnologias.map((t) => <Tecnologia key={t} valor={t} />)}
              </ul>
            </section>
          )}

          <div className={css.links}>
            {[[link, "Ver projeto", css.principal], [github, "GitHub", css.secundario]].map(([url, texto, classe]) => url && (
              <a key={texto} className={classe} href={url} target="_blank" rel="noreferrer" tabIndex={virado ? 0 : -1}
                onClick={(e) => e.stopPropagation()}>
                {texto}
              </a>
            ))}
          </div>
          <Dica texto="Toque para voltar" />
        </div>
      </div>
    </article>
  )
}

export default function Projetos() {
  const [projetos, setProjetos] = useState([])
  const [status, setStatus] = useState("carregando")

  useEffect(() => {
    const controle = new AbortController()
    async function buscar() {
      try {
        const res = await fetch(`${BASE_URL}/produtosMP/todos`, { signal: controle.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const dados = await res.json()
        if (!Array.isArray(dados)) throw new Error("Resposta inesperada")
        setProjetos(dados.map(normalizar))
        setStatus("pronto")
      } catch (erro) {
        if (erro.name === "AbortError") return
        console.error(erro)
        setStatus("erro")
      }
    }
    buscar()
    return () => controle.abort()
  }, [])

  // A altura da seção muda quando os dados chegam: recalcula os gatilhos do GSAP
  useEffect(() => {
    if (status !== "carregando") ScrollTrigger.refresh()
  }, [status])

  return (
    <section id="projetos" className={css.secao}>
      <h2>Soluções reais desenvolvidas com <span>tecnologia e estratégia</span></h2>
      <p className={css.intro}>Cada projeto foi pensado para resolver problemas de forma prática, com código limpo, design funcional e foco em resultado.</p>

      {status === "erro" && <p role="alert">Não foi possível carregar os projetos. Recarregue a página.</p>}
      {status === "pronto" && projetos.length === 0 && <p>Nenhum projeto publicado ainda.</p>}

      <div className={css.grade} aria-busy={status === "carregando"}>
        {status === "carregando" && [1, 2, 3, 4].map((n) => <div key={n} className={css.esqueleto} />)}
        {projetos.map((p, i) => (
          <Card key={p.id} numero={String(i + 1).padStart(2, "0")} {...p} />
        ))}
      </div>
    </section>
  )
}
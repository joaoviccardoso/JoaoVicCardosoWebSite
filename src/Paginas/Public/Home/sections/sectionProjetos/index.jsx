import { useEffect, useState } from "react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { buildImageUrl } from "../../../../../Utils/buildImagens"
import css from "./projetos.module.css"

const BASE_URL = import.meta.env.VITE_API_URL

// Pasta dos ícones de tecnologia: ajuste para onde os arquivos estão no seu projeto
const urlIcone = (arquivo) => `/icons/${arquivo}`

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
  }
}

function Tecnologia({ arquivo }) {
  const [falhou, setFalhou] = useState(false)
  const nome = arquivo.replace(/\.\w+$/, "")
  return (
    <li>
      {falhou ? nome : (
        <img src={urlIcone(arquivo)} alt={nome} title={nome} loading="lazy" decoding="async" onError={() => setFalhou(true)} />
      )}
    </li>
  )
}

function Card({ numero, nome, resumo, imagem, objetivo, tecnologias, link, github }) {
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
      onClick={alternar}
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
            {imagem && <img src={imagem} alt={`Tela do projeto ${nome}`} loading="lazy" decoding="async" />}
          </div>
          <div className={css.legenda}>
            <span className={css.corte} aria-hidden="true" />
            <span className={css.anel} aria-hidden="true" />
            <p>{resumo}</p>
          </div>
        </div>

        <div className={`${css.face} ${css.verso}`} aria-hidden={!virado}>
          <span className={css.aba} />
          <h3 className={css.titulo}>{nome}</h3>
          <div className={css.sobre}>
            <h4>Sobre o projeto</h4>
            <p>{resumo}</p>
          </div>
          {objetivo && (
            <>
              <h4>Objective</h4>
              <div className={css.caixa}><p>{objetivo}</p></div>
            </>
          )}
          {tecnologias.length > 0 && (
            <>
              <h4>Tech stack</h4>
              <ul className={css.stack}>
                {tecnologias.map((t) => <Tecnologia key={t} arquivo={t} />)}
              </ul>
            </>
          )}
          <div className={css.links}>
            {[[link, "Ver projeto"], [github, "GitHub"]].map(([url, texto]) => url && (
              <a key={texto} href={url} target="_blank" rel="noreferrer" tabIndex={virado ? 0 : -1}
                onClick={(e) => e.stopPropagation()}>
                {texto}
              </a>
            ))}
          </div>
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
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import joao from "/src/assets/joao.png"
import css from "./preloader.module.css"

// Só o que aparece (ou mexe no layout) logo de início
const IMAGENS = [joao]
const MODELOS = ["/models/codigo.glb"]
const LIMITE_MS = 6000
const MINIMO_MS = 1500 // tempo para o modelo ser visto, mesmo com tudo em cache
const SAIDA_MS = 1000
let jaCarregou = false // não repete ao voltar para a Home

const imagem = (src) => new Promise((ok) => {
  const img = new Image()
  img.onload = img.onerror = ok
  img.src = src
})

const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms))

export default function Preloader() {
  const [fase, setFase] = useState(jaCarregou ? "fim" : "carregando")
  const [progresso, setProgresso] = useState(0)
  const [temModelo, setTemModelo] = useState(false)
  const [tarefasOk, setTarefasOk] = useState(false) // recursos + tempo mínimo
  const [estourou, setEstourou] = useState(false) // passou do LIMITE_MS
  const quadro = useRef(null)
  const palco = useRef(null)
  const devolver = useRef(() => {})
  const saiu = useRef(false)

  // Pega emprestado o <canvas> do Hero (mesmo contexto WebGL, mesmo modelo)
  useEffect(() => {
    if (jaCarregou) return
    let frame
    const procurar = () => {
      if (saiu.current) return
      const canvas = document.querySelector("[data-pouso] canvas")
      if (!canvas || !palco.current) {
        frame = requestAnimationFrame(procurar)
        return
      }
      const origem = canvas.parentNode
      palco.current.appendChild(canvas)
      devolver.current = () => {
        origem.prepend(canvas)
        devolver.current = () => {}
      }
      setTemModelo(true)
    }
    procurar()
    return () => { cancelAnimationFrame(frame); devolver.current() }
  }, [])

  useEffect(() => {
    if (fase !== "carregando") return
    let vivo = true, feitos = 0
    const tarefas = [
      document.fonts.ready,
      ...IMAGENS.map(imagem),
      import("../Modelo3D/motor3d").then((m) => Promise.all(MODELOS.map(m.carregar))),
    ]
    const todas = Promise.all(tarefas.map((t) => t.catch(() => {}).then(() => {
      if (vivo) setProgresso(++feitos / tarefas.length)
    })))
    Promise.all([todas, esperar(MINIMO_MS)]).then(() => { if (vivo) setTarefasOk(true) })
    const timer = setTimeout(() => setEstourou(true), LIMITE_MS)
    return () => { vivo = false; clearTimeout(timer) }
  }, [fase])

  // Só sai com tudo pronto E o canvas capturado, ou ao atingir o limite
  useEffect(() => {
    if (fase !== "carregando") return
    if (!estourou && !(tarefasOk && temModelo)) return
    jaCarregou = true
    setProgresso(1)
    setFase("saindo")
  }, [fase, tarefasOk, temModelo, estourou])

  // trava scroll, foco e cliques só enquanto carrega
  useEffect(() => {
    if (fase !== "carregando") return
    const html = document.documentElement, root = document.getElementById("root")
    html.style.overflow = "hidden"
    root.inert = true
    return () => { html.style.overflow = ""; root.inert = false }
  }, [fase])

  // Saída: o quadro voa até a .figura do Hero (FLIP, só transform e opacity)
  useEffect(() => {
    if (fase !== "saindo") return
    saiu.current = true
    ScrollTrigger.refresh() // antes de medir o destino
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const el = quadro.current
    const alvo = document.querySelector("[data-pouso]")?.getBoundingClientRect()
    let animacao

    if (!reduzido && el) {
      const origem = el.getBoundingClientRect()
      const visivel = alvo && alvo.width > 0 && alvo.top < window.innerHeight && alvo.bottom > 0
      const destino = visivel
        ? `translate(${alvo.left - origem.left}px, ${alvo.top - origem.top}px) scale(${alvo.width / origem.width}, ${alvo.height / origem.height})`
        : "scale(1.08)" // sem Hero na tela: apenas um crossfade
      animacao = el.animate(
        [{ transform: "none", opacity: 1 }, { transform: destino, opacity: visivel ? 1 : 0 }],
        { duration: SAIDA_MS, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" }
      )
    }

    // Devolve o canvas no mesmo instante em que o preloader some
    const timer = setTimeout(() => { devolver.current(); setFase("fim") }, reduzido ? 250 : SAIDA_MS)
    return () => { clearTimeout(timer); animacao?.cancel() }
  }, [fase])

  if (fase === "fim") return null
  return createPortal(
    <div className={`${css.tela} ${fase === "saindo" ? css.saindo : ""}`} role="status" data-lenis-prevent>
      <div className={css.fundo} />
      <div ref={quadro} className={css.quadro} aria-hidden="true">
        <div className={css.moldura} />
        <div ref={palco} className={css.palco} />
      </div>
      <div className={css.info}>
        <p className={css.marca}>JVCODE<span>.TECH</span></p>
        <div className={css.trilha}><span style={{ transform: `scaleX(${progresso})` }} /></div>
        <p className={css.estado} aria-hidden="true">
          <span>{progresso < 1 ? "Carregando" : "Pronto"}</span>
          <span>{Math.round(progresso * 100)}%</span>
        </p>
      </div>
      <span className={css.leitor}>Carregando</span>
    </div>,
    document.body
  )
}
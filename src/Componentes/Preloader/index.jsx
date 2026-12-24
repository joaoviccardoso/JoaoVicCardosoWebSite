import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import css from "./preloader.module.css"

// Só o que aparece (ou mexe no layout) logo de início
const IMAGENS = ["/img/joao.png"]
const MODELOS = ["/models/codigo.glb"]
const LIMITE_MS = 6000
let jaCarregou = false // não repete ao voltar para a Home

const imagem = (src) => new Promise((ok) => {
  const img = new Image()
  img.onload = img.onerror = ok
  img.src = src
})

export default function Preloader() {
  const [fase, setFase] = useState(jaCarregou ? "fim" : "carregando")
  const [progresso, setProgresso] = useState(0)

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
    let timer
    const limite = new Promise((ok) => { timer = setTimeout(ok, LIMITE_MS) })
    Promise.race([todas, limite]).then(() => {
      if (!vivo) return
      jaCarregou = true
      setFase("saindo")
    })
    return () => { vivo = false; clearTimeout(timer) }
  }, [fase])

  // trava scroll, foco e cliques só enquanto carrega
  useEffect(() => {
    if (fase !== "carregando") return
    const html = document.documentElement, root = document.getElementById("root")
    html.style.overflow = "hidden"
    root.inert = true
    return () => { html.style.overflow = ""; root.inert = false }
  }, [fase])

  useEffect(() => {
    if (fase !== "saindo") return
    ScrollTrigger.refresh()
    const timer = setTimeout(() => setFase("fim"), 650)
    return () => clearTimeout(timer)
  }, [fase])

  if (fase === "fim") return null
  return createPortal(
    <div className={`${css.tela} ${fase === "saindo" ? css.saindo : ""}`} role="status" data-lenis-prevent>
      <p className={css.marca}>JVCODE.TECH</p>
      <div className={css.trilha}><span style={{ transform: `scaleX(${progresso})` }} /></div>
      <span className={css.leitor}>Carregando</span>
    </div>,
    document.body
  )
}

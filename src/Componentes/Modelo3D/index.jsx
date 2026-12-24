import { memo, useEffect, useRef } from "react"

function Modelo3D({ url, className, animar = false }) {
  const ref = useRef(null)
  useEffect(() => {
    let instancia, observador, cancelado = false
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // import dinâmico: o three.js fica fora do bundle inicial
    import("./motor3d").then(({ criar }) => {
      if (cancelado) return
      instancia = criar(ref.current, url, animar && !reduzir)
      observador = new IntersectionObserver(([e]) => instancia.visivel(e.isIntersecting), { rootMargin: "200px" })
      observador.observe(ref.current)
    })
    return () => {
      cancelado = true
      observador?.disconnect()
      instancia?.destruir()
    }
  }, [url, animar])
  return <canvas ref={ref} className={className} style={{ display: "block", width: "100%" }} aria-hidden="true" />
}

export default memo(Modelo3D)

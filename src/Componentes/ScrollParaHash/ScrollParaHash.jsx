import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export default function ScrollParaHash() {
    const { pathname, hash, key } = useLocation()

    useEffect(() => {
        const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const behavior = suave ? "smooth" : "auto"

        if (!hash) {
            window.scrollTo({ top: 0, behavior })
            return
        }

        // A seção pode ainda não existir (troca de rota, preloader): tenta por até 3s
        let tentativas = 0
        let timer
        const rolar = () => {
            const secao = document.getElementById(hash.slice(1))
            if (secao) secao.scrollIntoView({ behavior })
            else if (++tentativas < 30) timer = setTimeout(rolar, 100)
        }
        rolar()

        return () => clearTimeout(timer)
    }, [pathname, hash, key])

    return null
}
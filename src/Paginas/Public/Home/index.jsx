import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import Preloader from "../../../Componentes/Preloader"
import Hero from "./sections/sectionHero"
import Projetos from "./sections/sectionProjetos"
import Sobre from "./sections/sectionSobre"
import Tecnologias from "./sections/sectionTecnologias"
import Faco from "./sections/sectionFaco"

export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" })
  }, [hash])
  return (<><Preloader /><Hero /><Projetos /><Sobre /><Tecnologias /><Faco /></>)
}

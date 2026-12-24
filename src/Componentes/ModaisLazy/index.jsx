import { lazy, Suspense, useState } from "react"

// Baixa e monta o modal só na primeira abertura; depois mantém para a animação de saída.
function sobDemanda(importar) {
  const Modal = lazy(importar)
  return function ModalSobDemanda(props) {
    const [usado, setUsado] = useState(false)
    if (props.aberto && !usado) setUsado(true)
    return usado ? <Suspense fallback={null}><Modal {...props} /></Suspense> : null
  }
}

// Ajuste os caminhos conforme as pastas dos seus modais
export const ModalAviso = sobDemanda(() => import("../ModalAviso"))
export const ModalConfirmacao = sobDemanda(() => import("../ModalDeConfirmacao"))

import { BrowserRouter } from "react-router-dom"
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ScrollToTop from "./scrollToTop.jsx"
import './style/reset.css'
import ScrollParaHash from "./Componentes/ScrollParaHash/ScrollParaHash.jsx"

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ScrollParaHash/>
    <ScrollToTop/>
    <App />
  </BrowserRouter>
)

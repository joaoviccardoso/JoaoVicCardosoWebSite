import LinkParaNavegacao from '../Links/link'
import BtnLogin from '../../Buttons/BotaoLogin'

// "/#id" funciona de qualquer rota: volta para a home e vai até a seção
const links = [
    ["Home", "/"],
    ["Portfólio", "/#projetos"],
    ["Sobre mim", "/#sobre"],
    ["Tecnologias", "/#tecnologiasSecao"],
    ["Contato", "/#contato"],
]

function ListaNav({className}){
    return(
        <>
            {links.map(([texto, caminho]) => (
                <LinkParaNavegacao
                    key={caminho}
                    child={texto}
                    to={caminho}
                    className={className}
                />
            ))}
            <div>
                <BtnLogin/>
            </div>
        </>
    )
}

export default ListaNav
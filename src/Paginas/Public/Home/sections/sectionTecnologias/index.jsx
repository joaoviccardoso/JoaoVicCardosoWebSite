import CssHabilidades from "./tecnologias.module.css"
import MinhasHabilidades from "../../../../../Componentes/ComponetesCards/MinhasHabilidades";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imgHtml from "../../../../../assets/html.svg"
import imgCss from "../../../../../assets/css.svg"
import imgJs from "../../../../../assets/js.svg"
import imgReact from "../../../../../assets/react.svg"
import imgNode from "../../../../../assets/node.svg"
import imgUiUx from "../../../../../assets/ui-ux.svg"
import imgBootstrap from "../../../../../assets/bootstrap.svg"
import imgFigma from "../../../../../assets/figma.svg"
import imgGitHub from "../../../../../assets/github.svg"

function SecaoHabilidades(){
    const containerPai = useRef(null)
    const el = useRef(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        let ctx;

        const images = el.current.querySelectorAll("img");
        let loaded = 0;

        images.forEach((img) => {
            if (img.complete) {
                loaded++;
            } else {
                img.onload = check;
            }
        });

        function check() {
            loaded++;
            if (loaded === images.length) initAnimation();
        }

        if (loaded === images.length) initAnimation();

        function initAnimation() {
            ctx = gsap.context(() => {

                gsap.to(el.current, {
                    x: () => -(el.current.scrollWidth - window.innerWidth),
                    y: () => -(el.current.scrollWidth * 0.5), 
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerPai.current,
                        pin: true,
                        start: "top top",
                        end: () => `+=${el.current.scrollWidth}`, 
                        scrub: 1,
                        invalidateOnRefresh: true
                    }
            });
        });

        ScrollTrigger.refresh();
        }

        return () => {
            if (ctx) ctx.revert();
        };

    }, []);

    // Entrada dos cards. Anima o <div> de dentro do <li>:
    // o <li> guarda a posição (CSS) e o wrapper pertence ao pin/scrub.
    useLayoutEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const itens = el.current.querySelectorAll("li");
        const cards = Array.from(itens, (li) => li.firstElementChild);
        const escondido = { autoAlpha: 0, scale: 0.85, y: 40 };

        gsap.set(cards, escondido);

        // IntersectionObserver enxerga o movimento diagonal (transform) nos dois eixos
        const observer = new IntersectionObserver((entradas) => {
            entradas.forEach(({ target, isIntersecting, intersectionRatio }) => {
                const card = target.firstElementChild;

                if (intersectionRatio >= 0.2) {
                    gsap.to(card, { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "power2.out", overwrite: true });
                } else if (!isIntersecting) {
                    // saiu da tela: prepara para entrar de novo
                    gsap.set(card, { ...escondido, overwrite: true });
                }
            });
        }, { threshold: [0, 0.25] });

        itens.forEach((li) => observer.observe(li));

        return () => {
            observer.disconnect();
            gsap.killTweensOf(cards);
            gsap.set(cards, { clearProps: "all" });
        };
    }, []);

    const habilidades = [
        [imgHtml, "HTML"], [imgCss, "CSS"], [imgJs, "JS"],
        [imgReact, "React"], [imgNode, "Node"], [imgUiUx, "UI e UX"],
        [imgBootstrap, "Bootstrap"], [imgFigma, "Figma"], [imgGitHub, "GitHub"],
    ];

    return(
        <section className={CssHabilidades.secaoHabilidades} ref={containerPai} id="tecnologiasSecao">
            
            <div ref={el} className={CssHabilidades.wrapper}>
                <h2>Além do código, <span>existe uma história.</span></h2>
                <p className={CssHabilidades.intro}>Sou desenvolvedor, focado em criar soluções eficientes, aprimorar minhas habilidades e acompanhar a evolução da tecnologia.</p>
                <ul className={CssHabilidades.ulListaHabilidades}>
                    {habilidades.map(([img, nome], i) => (
                        <li key={nome} className={CssHabilidades[`divs${i + 1}`]}>
                            <MinhasHabilidades img={img} alt={`Imagem da tecnologia ${nome}`} />
                        </li>
                    ))}
                </ul>
            </div>
            
        </section>
    )
}

export default SecaoHabilidades
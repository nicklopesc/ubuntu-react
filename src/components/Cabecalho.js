import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import Icone from "./Icone";
import navegacao from "./navegacao";
import "./Cabecalho.css";

/*
  Desktop/tablet: barra no topo com a marca e os links.
  Celular: a marca fica no topo e os links viram uma barra de abas fixa
  embaixo, ao alcance do polegar e com ícone + palavra (bom para quem
  ainda está aprendendo a ler).
*/
export default function Cabecalho() {
  return (
    <>
      <header className="cabecalho">
        <div className="container cabecalho__linha">
          <Link to="/" className="marca" aria-label="Ubuntu Cultural Blackzinho, página inicial">
            <Logo tamanho={44} />
            <span className="marca__nome">
              <span className="marca__pre">Ubuntu Cultural</span>
              Blackzinho
            </span>
          </Link>

          <nav aria-label="Principal" className="nav-topo">
            <ul>
              {navegacao.map((item) => (
                <li key={item.para}>
                  <NavLink
                    to={item.para}
                    end={item.para === "/"}
                    className={({ isActive }) =>
                      `nav-topo__link nav-topo__link--${item.cor}${isActive ? " ativo" : ""}`
                    }
                  >
                    {item.rotulo}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <nav aria-label="Principal (celular)" className="abas">
        <ul>
          {navegacao.map((item) => (
            <li key={item.para}>
              <NavLink
                to={item.para}
                end={item.para === "/"}
                className={({ isActive }) => `abas__link abas__link--${item.cor}${isActive ? " ativo" : ""}`}
              >
                <span className="abas__icone">
                  <Icone nome={item.icone} tamanho={24} />
                </span>
                {item.curto || item.rotulo}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

import { Link } from "react-router-dom";
import Logo from "./Logo";
import navegacao from "./navegacao";
import { FONTE_LIVROS } from "../dados/livros";
import "./Rodape.css";

export default function Rodape() {
  return (
    <footer className="rodape">
      <span className="faixa-kente" aria-hidden="true" />
      <div className="container rodape__grade">
        <div className="rodape__marca">
          <Logo tamanho={56} />
          <p className="rodape__lema">Eu sou porque nós somos.</p>
          <p>
            Projeto cultural de representatividade negra na infância, com música, literatura e
            criações da comunidade.
          </p>
          <p className="rodape__simbolo">
            Nossa marca é o <strong>Sankofa</strong>, símbolo adinkra que quer dizer “volte e
            pegue”: aprender com quem veio antes e levar essas histórias adiante.
          </p>
        </div>

        <nav aria-label="Rodapé" className="rodape__col">
          <h2 className="rodape__titulo">Explorar</h2>
          <ul>
            {navegacao.map((item) => (
              <li key={item.para}>
                <Link to={item.para}>{item.rotulo}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rodape__col">
          <h2 className="rodape__titulo">Créditos</h2>
          <ul>
            <li>Livros: {FONTE_LIVROS}</li>
            <li>Vídeos provisórios: Ypsilon</li>
            <li>Nomes das crianças na galeria são fictícios</li>
          </ul>
        </div>
      </div>

      <div className="container rodape__base">
        <p>Desenvolvido por Nicole Lopes</p>
        <p>Ubuntu Cultural Blackzinho</p>
      </div>
    </footer>
  );
}

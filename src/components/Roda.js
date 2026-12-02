import { Link } from "react-router-dom";
import livros from "../dados/livros";
import "./Roda.css";

/*
  Elemento principal da Home: uma criança no centro e os livros do acervo
  em roda à sua volta — "eu sou porque nós somos".
  As capas são links para a biblioteca.
*/
// Posição de cada capa no círculo, em % do quadrado da roda.
// Só left/top (sem rotate): capas giradas e reduzidas apareciam
// embaralhadas em algumas placas de vídeo.
function posicao(i, total) {
  const ang = (i / total) * 2 * Math.PI - Math.PI / 2;
  return {
    left: `${(50 + 40 * Math.cos(ang)).toFixed(2)}%`,
    top: `${(50 + 40 * Math.sin(ang)).toFixed(2)}%`,
  };
}

export default function Roda({ foto, alt }) {
  return (
    <div className="roda">
      <span className="roda__trilha" aria-hidden="true" />
      <img className="roda__centro" src={foto} alt={alt} />
      <ul className="roda__capas" aria-label="Livros do acervo">
        {livros.map((livro, i) => (
          <li key={livro.id} className="roda__item" style={posicao(i, livros.length)}>
            <Link to={`/literatura#${livro.id}`} className="roda__capa">
              <img src={livro.capa} alt={`Capa do livro ${livro.titulo}`} />
            </Link>
          </li>
        ))}
      </ul>
      <span className="roda__selo" aria-hidden="true">
        6 livros
        <br />4 cantigas
      </span>
    </div>
  );
}

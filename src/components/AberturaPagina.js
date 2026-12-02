import Icone from "./Icone";
import "./AberturaPagina.css";

/*
  Abertura das páginas internas: um grande cartão arredondado na cor da
  área, com textura de grão, e à direita uma "ilustração" feita de formas:
  uma bolha com estampa de cera e um medalhão com o ícone da área.
  cor: "musica" | "livro" | "roda"
*/
export default function AberturaPagina({ cor, icone, olho, titulo, children }) {
  return (
    <section className="abertura" aria-labelledby="titulo-pagina">
      <div className="container">
        <div className={`abertura__cartao abertura--${cor} textura`}>
          <div className="abertura__texto">
            <p className="olho">{olho}</p>
            <h1 id="titulo-pagina">{titulo}</h1>
            {children && <div className="abertura__intro">{children}</div>}
          </div>
          <div className="abertura__arte" aria-hidden="true">
            <span className="abertura__bolha bolha" />
            <span className="abertura__medalhao">
              <Icone nome={icone} tamanho={72} />
            </span>
            <span className="abertura__confete abertura__confete--1" />
            <span className="abertura__confete abertura__confete--2" />
            <span className="abertura__confete abertura__confete--3" />
          </div>
        </div>
      </div>
    </section>
  );
}

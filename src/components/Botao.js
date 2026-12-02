import { Link } from "react-router-dom";
import Icone from "./Icone";
import "./Botao.css";

/*
  Botão único do sistema.
  variante: "principal" (noite), "creme", "vazado" (sobre a noite), "contorno",
            "mostarda", "lavanda", "coral"
  Renderiza <Link> (para), <a> (href) ou <button>.
*/
export default function Botao({
  para,
  href,
  variante = "principal",
  icone,
  children,
  className = "",
  ...resto
}) {
  const classes = `botao botao--${variante} ${className}`.trim();
  const conteudo = (
    <>
      <span>{children}</span>
      {icone && <Icone nome={icone} tamanho={22} className="botao__icone" />}
    </>
  );

  if (para) {
    return (
      <Link to={para} className={classes} {...resto}>
        {conteudo}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...resto}>
        {conteudo}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...resto}>
      {conteudo}
    </button>
  );
}

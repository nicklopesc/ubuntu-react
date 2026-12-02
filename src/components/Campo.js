import Icone from "./Icone";
import "./Formulario.css";

/*
  Campo de formulário com rótulo visível, dica opcional e mensagem de erro
  ligada ao campo por aria-describedby (o leitor de tela lê a dica e o erro).
*/
export default function Campo({ id, rotulo, dica, erro, obrigatorio, ...input }) {
  const descricoes = [dica && `${id}-dica`, erro && `${id}-erro`].filter(Boolean).join(" ");
  return (
    <div className={`campo${erro ? " campo--erro" : ""}`}>
      <label htmlFor={id} className="campo__rotulo">
        {rotulo}
        {obrigatorio ? (
          <span className="campo__obrig" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="campo__opcional">(opcional)</span>
        )}
      </label>
      {dica && (
        <p id={`${id}-dica`} className="campo__dica">
          {dica}
        </p>
      )}
      <input
        id={id}
        name={id}
        className="campo__entrada"
        required={obrigatorio}
        aria-invalid={erro ? "true" : undefined}
        aria-describedby={descricoes || undefined}
        {...input}
      />
      {erro && (
        <p id={`${id}-erro`} className="campo__erro">
          <Icone nome="alerta" tamanho={20} />
          {erro}
        </p>
      )}
    </div>
  );
}

// Caixa de mensagem: informação, limitação conhecida ou retorno de envio.
export function Aviso({ tipo = "info", titulo, children, ...resto }) {
  return (
    <div className={`aviso aviso--${tipo}`} {...resto}>
      <span className="aviso__icone">
        <Icone nome={tipo === "sucesso" ? "ok" : "alerta"} tamanho={24} />
      </span>
      <div className="aviso__texto">
        {titulo && <p className="aviso__titulo">{titulo}</p>}
        {children}
      </div>
    </div>
  );
}

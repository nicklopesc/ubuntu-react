import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../../components/Layout";
import AberturaPagina from "../../components/AberturaPagina";
import Botao from "../../components/Botao";
import Campo, { Aviso } from "../../components/Campo";
import livros, { FONTE_LIVROS } from "../../dados/livros";
import "./Literatura.css";

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function hojeISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

/* ---------- Estante: um livro em destaque + prateleira ---------- */
function Estante() {
  const { hash } = useLocation();
  const inicial = Math.max(0, livros.findIndex((l) => `#${l.id}` === hash));
  const [atual, setAtual] = useState(inicial);
  const area = useRef(null);
  const livro = livros[atual];

  // links da Home (/literatura#id) abrem o livro certo
  useEffect(() => {
    const i = livros.findIndex((l) => `#${l.id}` === hash);
    if (i >= 0) {
      setAtual(i);
      area.current?.scrollIntoView({ block: "start" });
    }
  }, [hash]);

  return (
    <section className="secao estante" aria-labelledby="titulo-estante" ref={area}>
      <div className="container">
        <h2 id="titulo-estante" className="estante__titulo">
          A estante da roda
        </h2>

        <article className="livro-aberto textura textura--noite" aria-live="polite" id={livro.id}>
          <div className="livro-aberto__capa">
            <span className="livro-aberto__sol bolha" aria-hidden="true" />
            <img key={livro.id} src={livro.capa} alt={`Capa do livro ${livro.titulo}`} />
          </div>
          <div className="livro-aberto__texto">
            <p className="livro-aberto__fonte">{FONTE_LIVROS}</p>
            <h3 className="livro-aberto__nome">{livro.titulo}</h3>
            <p className="livro-aberto__resumo">{livro.resumo}</p>
            <dl className="creditos">
              {livro.creditos.map(([papel, nome]) => (
                <div key={papel}>
                  <dt>{papel}</dt>
                  <dd>{nome}</dd>
                </div>
              ))}
            </dl>
            <div className="livro-aberto__acoes">
              <Botao href={livro.pdf} target="_blank" rel="noopener noreferrer" variante="creme" icone="abrir">
                Ler agora
              </Botao>
              <Botao href={livro.pdf} download={`${livro.id}.pdf`} variante="vazado" icone="baixar">
                Baixar PDF
              </Botao>
            </div>
            <p className="livro-aberto__peso">
              Arquivo PDF de {livro.tamanho}. No celular, prefira baixar usando Wi-Fi.
            </p>
          </div>
        </article>

        <div className="prateleira">
          <p className="prateleira__dica" id="dica-prateleira">
            Toque em uma capa para abrir o livro
          </p>
          <ul aria-describedby="dica-prateleira">
            {livros.map((l, i) => (
              <li key={l.id}>
                <button
                  type="button"
                  className="prateleira__livro"
                  aria-pressed={i === atual}
                  onClick={() => setAtual(i)}
                >
                  <img src={l.capa} alt="" />
                  <span className="prateleira__nome">{l.titulo}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Dia do Conto ---------- */
function DiaDoConto() {
  const vazio = { nome: "", email: "", data: "", horario: "" };
  const [valores, setValores] = useState(vazio);
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(null);
  const resumoErro = useRef(null);
  const sucesso = useRef(null);

  function validar(v) {
    const e = {};
    if (!v.nome.trim()) e.nome = "Escreva seu nome.";
    if (!v.email.trim()) e.email = "Escreva seu e-mail para a gente responder.";
    else if (!EMAIL_VALIDO.test(v.email)) e.email = "Confira o e-mail. Ele precisa ter @ e um ponto, como nome@email.com.";
    if (!v.data) e.data = "Escolha um dia.";
    else if (v.data < hojeISO()) e.data = "Escolha hoje ou um dia que ainda vai chegar.";
    if (!v.horario) e.horario = "Escolha um horário.";
    return e;
  }

  function mudar(evento) {
    const { name, value } = evento.target;
    setValores((v) => ({ ...v, [name]: value }));
    if (erros[name]) setErros((e) => ({ ...e, [name]: undefined }));
  }

  function enviar(evento) {
    evento.preventDefault();
    const e = validar(valores);
    setErros(e);
    if (Object.keys(e).length) {
      setEnviado(null);
      setTimeout(() => resumoErro.current?.focus(), 0);
      return;
    }
    setEnviado(valores);
    setValores(vazio);
    setTimeout(() => sucesso.current?.focus(), 0);
  }

  const qtdErros = Object.values(erros).filter(Boolean).length;
  const dataBonita = (iso) => iso.split("-").reverse().join("/");

  return (
    <section className="secao conto" aria-labelledby="titulo-conto">
      <div className="container conto__grade">
        <div className="conto__texto">
          <p className="olho">Dia do Conto</p>
          <h2 id="titulo-conto">Que tal uma roda de leitura?</h2>
          <p>
            Escolas, bibliotecas, projetos sociais e famílias podem agendar um Dia do Conto: um
            encontro para ler em voz alta e conversar sobre as histórias da estante.
          </p>
          <ol className="conto__passos">
            <li>Preencha seus dados e escolha o dia e o horário.</li>
            <li>A equipe confirma a data com você por e-mail.</li>
            <li>No dia, a gente se encontra para ler junto.</li>
          </ol>
        </div>

        <form className="form" noValidate onSubmit={enviar} aria-labelledby="titulo-form-conto">
          <div className="form__cabeca">
            <h3 id="titulo-form-conto" className="form__titulo">
              Agendar Dia do Conto
            </h3>
            <p className="form__legenda-obrig">Campos com * são obrigatórios.</p>
          </div>

          {qtdErros > 0 && (
            <div ref={resumoErro} tabIndex={-1}>
              <Aviso tipo="erro" titulo={qtdErros === 1 ? "Falta arrumar 1 campo" : `Faltam arrumar ${qtdErros} campos`}>
                <p>Veja as mensagens em vermelho abaixo de cada campo.</p>
              </Aviso>
            </div>
          )}

          {enviado && (
            <div ref={sucesso} tabIndex={-1}>
              <Aviso tipo="sucesso" titulo="Pedido preenchido!">
                <p>
                  Dia {dataBonita(enviado.data)}, às {enviado.horario}, em nome de {enviado.nome}.
                </p>
                <p>
                  Atenção: o envio automático ainda não está ligado, então este pedido não chega à
                  equipe por aqui.
                </p>
              </Aviso>
            </div>
          )}

          <fieldset className="form__grupo">
            <legend className="form__grupo-titulo">Quem está agendando</legend>
            <Campo id="nome" rotulo="Nome" obrigatorio autoComplete="name" value={valores.nome} onChange={mudar} erro={erros.nome} />
            <Campo
              id="email"
              rotulo="E-mail"
              type="email"
              obrigatorio
              autoComplete="email"
              inputMode="email"
              placeholder="nome@email.com"
              value={valores.email}
              onChange={mudar}
              erro={erros.email}
            />
          </fieldset>

          <fieldset className="form__grupo">
            <legend className="form__grupo-titulo">Quando</legend>
            <div className="form__duas">
              <Campo id="data" rotulo="Dia" type="date" min={hojeISO()} obrigatorio value={valores.data} onChange={mudar} erro={erros.data} />
              <Campo id="horario" rotulo="Horário" type="time" obrigatorio value={valores.horario} onChange={mudar} erro={erros.horario} />
            </div>
          </fieldset>

          <div className="form__acoes">
            <Botao type="submit" icone="calendario">
              Enviar pedido
            </Botao>
          </div>
        </form>
      </div>
    </section>
  );
}

export default function Literatura() {
  return (
    <Layout titulo="Histórias">
      <AberturaPagina cor="livro" icone="livro" olho="Histórias" titulo="Escolha um livro">
        <p>
          Seis histórias com protagonistas negros para ler na tela, baixar e contar em voz alta.
          Todos os livros são gratuitos.
        </p>
      </AberturaPagina>
      <Estante />
      <DiaDoConto />
    </Layout>
  );
}

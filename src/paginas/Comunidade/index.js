import { useRef, useState } from "react";
import Layout from "../../components/Layout";
import AberturaPagina from "../../components/AberturaPagina";
import Botao from "../../components/Botao";
import Icone from "../../components/Icone";
import Campo, { Aviso } from "../../components/Campo";
import projetos from "../../dados/comunidade";
import "./Comunidade.css";

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Opções do formulário original, mantidas.
const TIPOS = [
  { id: "tipo-conto", valor: "Conto", rotulo: "Conto" },
  { id: "tipo-poesia", valor: "Poesia/Poema", rotulo: "Poesia ou poema" },
  { id: "tipo-musica", valor: "Música", rotulo: "Música: letra, áudio ou vídeo" },
  { id: "tipo-outro", valor: "Outro", rotulo: "Outro" },
];

const PASSOS = [
  { titulo: "Crie", texto: "Um conto, um poema, um desenho, uma música. Do seu jeito." },
  { titulo: "Envie", texto: "Preencha o formulário e anexe o arquivo. Pode pedir ajuda a um adulto." },
  { titulo: "Apareça no mural", texto: "Os projetos escolhidos aparecem aqui, para todo mundo ver." },
];

function FormularioProjeto() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [tipos, setTipos] = useState([]);
  const [arquivo, setArquivo] = useState(null);
  const [arrastando, setArrastando] = useState(false);
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(null);
  const resumoErro = useRef(null);
  const sucesso = useRef(null);
  const campoArquivo = useRef(null);

  function alternarTipo(valor) {
    setTipos((t) => (t.includes(valor) ? t.filter((x) => x !== valor) : [...t, valor]));
    setErros((e) => ({ ...e, tipos: undefined }));
  }

  function escolherArquivo(evento) {
    setArquivo(evento.target.files[0] || null);
    setErros((e) => ({ ...e, arquivo: undefined }));
  }

  function enviar(evento) {
    evento.preventDefault();
    const e = {};
    if (!nome.trim()) e.nome = "Escreva seu nome completo.";
    if (!email.trim()) e.email = "Escreva um e-mail para a gente falar com você.";
    else if (!EMAIL_VALIDO.test(email)) e.email = "Confira o e-mail. Ele precisa ter @ e um ponto, como nome@email.com.";
    if (!tipos.length) e.tipos = "Marque pelo menos um tipo de projeto.";
    if (!arquivo) e.arquivo = "Escolha o arquivo do seu projeto.";
    setErros(e);

    if (Object.keys(e).length) {
      setEnviado(null);
      setTimeout(() => resumoErro.current?.focus(), 0);
      return;
    }
    setEnviado({ nome, arquivo: arquivo.name });
    setNome("");
    setEmail("");
    setTipos([]);
    setArquivo(null);
    if (campoArquivo.current) campoArquivo.current.value = "";
    setTimeout(() => sucesso.current?.focus(), 0);
  }

  const qtdErros = Object.values(erros).filter(Boolean).length;

  return (
    <form className="form form--roda" noValidate onSubmit={enviar} aria-labelledby="titulo-form-projeto">
      <div className="form__cabeca">
        <h3 id="titulo-form-projeto" className="form__titulo">
          Enviar meu projeto
        </h3>
        <p className="form__legenda-obrig">Campos com * são obrigatórios.</p>
      </div>

      {qtdErros > 0 && (
        <div ref={resumoErro} tabIndex={-1}>
          <Aviso tipo="erro" titulo={qtdErros === 1 ? "Falta arrumar 1 campo" : `Faltam arrumar ${qtdErros} campos`}>
            <p>Veja as mensagens em vermelho em cada parte do formulário.</p>
          </Aviso>
        </div>
      )}

      {enviado && (
        <div ref={sucesso} tabIndex={-1}>
          <Aviso tipo="sucesso" titulo={`Obrigado, ${enviado.nome.split(" ")[0]}!`}>
            <p>O formulário com o arquivo “{enviado.arquivo}” foi preenchido certinho.</p>
            <p>
              Atenção: o envio automático ainda não está ligado, então o projeto não chega à equipe
              por aqui.
            </p>
          </Aviso>
        </div>
      )}

      <fieldset className="form__grupo">
        <legend className="form__grupo-titulo">Sobre você</legend>
        <Campo
          id="nome-completo"
          rotulo="Nome completo"
          obrigatorio
          autoComplete="name"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            setErros((x) => ({ ...x, nome: undefined }));
          }}
          erro={erros.nome}
        />
        <Campo
          id="email-projeto"
          rotulo="E-mail"
          type="email"
          obrigatorio
          inputMode="email"
          autoComplete="email"
          placeholder="meuemail@email.com"
          dica="Se você é criança, use o e-mail de um adulto da família ou da escola."
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErros((x) => ({ ...x, email: undefined }));
          }}
          erro={erros.email}
        />
      </fieldset>

      <fieldset className="form__grupo" aria-describedby={erros.tipos ? "tipos-erro" : undefined}>
        <legend className="form__grupo-titulo">
          Que tipo de projeto é?
          <span className="campo__obrig" aria-hidden="true">
            *
          </span>
        </legend>
        <p className="campo__dica">Pode marcar mais de um.</p>
        <div className="opcoes">
          {TIPOS.map((t) => (
            <div className="opcao" key={t.id}>
              <input
                type="checkbox"
                id={t.id}
                name="tipo"
                value={t.valor}
                checked={tipos.includes(t.valor)}
                onChange={() => alternarTipo(t.valor)}
              />
              <label htmlFor={t.id}>{t.rotulo}</label>
            </div>
          ))}
        </div>
        {erros.tipos && (
          <p id="tipos-erro" className="campo__erro">
            <Icone nome="alerta" tamanho={20} />
            {erros.tipos}
          </p>
        )}
      </fieldset>

      <fieldset className="form__grupo">
        <legend className="form__grupo-titulo">
          Arquivo
          <span className="campo__obrig" aria-hidden="true">
            *
          </span>
        </legend>
        <div
          className={`arquivo${arrastando ? " arquivo--arrastando" : ""}${erros.arquivo ? " campo--erro" : ""}`}
          onDragEnter={() => setArrastando(true)}
          onDragLeave={() => setArrastando(false)}
          onDrop={() => setArrastando(false)}
        >
          <span className="arquivo__icone bolha" aria-hidden="true">
            <Icone nome="enviar" tamanho={30} />
          </span>
          <label htmlFor="meu-arquivo" className="arquivo__titulo">
            {arquivo ? "Trocar arquivo" : "Escolher arquivo"}
          </label>
          <span id="arquivo-dica" className="campo__dica">
            PDF, imagem, áudio ou vídeo. Toque aqui ou arraste o arquivo.
          </span>
          {arquivo && <span className="arquivo__nome">{arquivo.name}</span>}
          <input
            ref={campoArquivo}
            type="file"
            id="meu-arquivo"
            name="meu-arquivo"
            onChange={escolherArquivo}
            aria-invalid={erros.arquivo ? "true" : undefined}
            aria-describedby={`arquivo-dica${erros.arquivo ? " arquivo-erro" : ""}`}
          />
        </div>
        {erros.arquivo && (
          <p id="arquivo-erro" className="campo__erro">
            <Icone nome="alerta" tamanho={20} />
            {erros.arquivo}
          </p>
        )}
      </fieldset>

      <div className="form__acoes">
        <Botao type="submit" variante="coral" icone="enviar">
          Enviar projeto
        </Botao>
      </div>
    </form>
  );
}

export default function Comunidade() {
  return (
    <Layout titulo="Roda">
      <AberturaPagina cor="roda" icone="roda" olho="Roda" titulo="Entre na roda">
        <p>
          Este espaço é da comunidade. Mande seus contos, poemas, histórias, desenhos, vídeos e
          áudios, e conte o que achou dos livros e das cantigas.
        </p>
      </AberturaPagina>

      <section className="secao" aria-labelledby="titulo-passos">
        <div className="container">
          <h2 id="titulo-passos" className="comunidade__titulo">
            Como participar
          </h2>
          <ol className="passos">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className="passo">
                <span className="passo__numero" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="passo__titulo">{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="secao envio" aria-labelledby="titulo-envio">
        <div className="container envio__grade">
          <div className="envio__texto">
            <h2 id="titulo-envio" className="comunidade__titulo">
              Mande seu projeto
            </h2>
            <p>Leva poucos minutos. Antes de enviar, confira:</p>
            <ul className="envio__checklist">
              <li>
                <Icone nome="ok" tamanho={22} />O projeto foi feito por você ou pela sua turma.
              </li>
              <li>
                <Icone nome="ok" tamanho={22} />
                Um adulto responsável sabe que você está enviando.
              </li>
              <li>
                <Icone nome="ok" tamanho={22} />
                Fotos com rostos de crianças só com autorização da família.
              </li>
            </ul>
            <Aviso tipo="info" titulo="Envio em construção">
              <p>
                O formulário confere os dados, mas ainda não está ligado a um servidor. Por enquanto,
                nenhum arquivo sai do seu aparelho.
              </p>
            </Aviso>
          </div>
          <FormularioProjeto />
        </div>
      </section>

      <section className="secao mural" aria-labelledby="titulo-mural">
        <div className="container">
          <div className="mural__cabeca">
            <h2 id="titulo-mural" className="comunidade__titulo">
              Mural da comunidade
            </h2>
            <p>Os nomes das crianças são fictícios, para proteger quem participa.</p>
          </div>
          <ul className="mural__grade">
            {projetos.map((p, i) => (
              <li key={p.id} className={`mural__item mural__item--${i + 1}`}>
                <figure>
                  <div className="mural__moldura">
                    <img src={p.foto} alt={p.alt} loading="lazy" />
                  </div>
                  <figcaption>
                    <span className="mural__nome">{p.nome}</span>
                    <span>
                      {p.idade} anos · {p.local}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
}

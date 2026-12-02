import { Link } from "react-router-dom";
import Layout from "../../components/Layout";
import Botao from "../../components/Botao";
import Icone from "../../components/Icone";
import Roda from "../../components/Roda";
import livros from "../../dados/livros";
import cantigas from "../../dados/cantigas";
import projetos from "../../dados/comunidade";
import "./Home.css";

const areas = [
  {
    para: "/musical",
    cor: "musica",
    icone: "musical",
    titulo: "Cantigas",
    convite: "Vamos cantar?",
    texto: "Cantigas em vídeo para ouvir, dançar e cantar junto.",
  },
  {
    para: "/literatura",
    cor: "livro",
    icone: "livro",
    titulo: "Histórias",
    convite: "Escolha um livro",
    texto: "Histórias com protagonistas negros para ler e baixar.",
  },
  {
    para: "/comunidade",
    cor: "roda",
    icone: "roda",
    titulo: "Roda",
    convite: "Mostre o que criou",
    texto: "Mande seu conto, poema, desenho ou música.",
  },
];

// "Livro do dia": muda conforme o dia do mês, sempre um livro real do acervo.
const livroDoDia = livros[new Date().getDate() % livros.length];

function saudacao() {
  const h = new Date().getHours();
  if (h < 12) return "Bom dia!";
  if (h < 18) return "Boa tarde!";
  return "Boa noite!";
}

export default function Home() {
  const fotoCentro = projetos.find((p) => p.id === "vitoria");
  const fotoRoda = projetos.find((p) => p.id === "dandara");
  const naEstante = livros.filter((l) => l.id !== livroDoDia.id).slice(0, 3);
  const cantiga = cantigas[0];

  return (
    <Layout>
      {/* ---------- Abertura: a "capa do livro" ---------- */}
      <section className="home-abertura" aria-labelledby="titulo-home">
        <div className="container">
          <div className="home-abertura__cartao textura textura--noite">
            <div className="home-abertura__texto">
              <p className="olho home-abertura__olho">Cultura negra para a infância</p>
              <h1 id="titulo-home">
                Eu sou porque <span className="destaque-nos">nós</span> somos.
              </h1>
              <p className="texto-intro">
                Um lugar para ouvir cantigas, ler histórias e mostrar o que você cria. Aqui, crianças
                negras estão no centro de cada história.
              </p>
              <div className="home-abertura__acoes">
                <Botao para="/literatura" variante="creme" icone="seta">
                  Começar a aventura
                </Botao>
                <Botao para="/musical" variante="vazado" icone="musical">
                  Ouvir cantigas
                </Botao>
              </div>
              <p className="home-abertura__nota">
                <strong>Ubuntu</strong> é uma palavra de povos africanos de línguas bantas. Quer
                dizer que a gente só existe junto: eu sou porque nós somos.
              </p>
            </div>
            <div className="home-abertura__arte">
              <Roda foto={fotoCentro.foto} alt={fotoCentro.alt} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Painel do dia ---------- */}
      <section className="secao painel" aria-labelledby="titulo-painel">
        <div className="container">
          <p className="painel__ola">{saudacao()}</p>
          <h2 id="titulo-painel" className="titulo-secao">
            O que vamos fazer hoje?
          </h2>

          <nav className="atalhos" aria-label="Atalhos">
            {areas.map((a) => (
              <Link key={a.para} to={a.para} className={`atalho atalho--${a.cor}`}>
                <span className="atalho__icone">
                  <Icone nome={a.icone} tamanho={20} />
                </span>
                {a.titulo}
              </Link>
            ))}
          </nav>

          <article className="livro-do-dia textura" aria-labelledby="titulo-livro-dia">
            <div className="livro-do-dia__texto">
              <p className="livro-do-dia__rotulo">Livro do dia</p>
              <h3 id="titulo-livro-dia">{livroDoDia.titulo}</h3>
              <p>{livroDoDia.resumo}</p>
              <Botao para={`/literatura#${livroDoDia.id}`} icone="livro">
                Ler agora
              </Botao>
            </div>
            <div className="livro-do-dia__arte" aria-hidden="true">
              <span className="livro-do-dia__bolha bolha-2" />
              <img src={livroDoDia.capa} alt="" />
            </div>
          </article>
        </div>
      </section>

      {/* ---------- Três caminhos ---------- */}
      <section className="secao caminhos" aria-labelledby="titulo-caminhos">
        <div className="container">
          <div className="cabeca-secao">
            <h2 id="titulo-caminhos" className="titulo-secao">
              Escolha seu caminho
            </h2>
          </div>
          <ul className="caminhos__grade">
            {areas.map((area) => (
              <li key={area.para}>
                <Link to={area.para} className={`caminho caminho--${area.cor} textura`}>
                  <span className="caminho__convite">{area.convite}</span>
                  <span className="caminho__titulo">{area.titulo}</span>
                  <span className="caminho__texto">{area.texto}</span>
                  <span className="caminho__arte" aria-hidden="true">
                    <span className="caminho__bolha bolha" />
                    <span className="caminho__icone">
                      <Icone nome={area.icone} tamanho={44} />
                    </span>
                  </span>
                  <span className="caminho__ir" aria-hidden="true">
                    <Icone nome="seta" tamanho={24} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Quem somos ---------- */}
      <section className="secao quem-somos" aria-labelledby="titulo-quem">
        <div className="container">
          <div className="quem-somos__cartao">
            <span className="faixa-kente quem-somos__faixa" aria-hidden="true" />
            <div className="quem-somos__grade">
              <div>
                <p className="olho">Quem somos</p>
                <h2 id="titulo-quem" className="quem-somos__frase">
                  Toda criança merece se ver nas histórias que escuta.
                </h2>
              </div>
              <div className="quem-somos__texto">
                <p>
                  Somos um projeto cultural criado para ampliar a representatividade negra na
                  infância. Nosso principal objetivo é espalhar essa cultura pela música e pela
                  literatura e, claro, construir um espaço em que a comunidade também possa mostrar
                  seus projetos.
                </p>
                <ul className="quem-somos__pilares">
                  <li className="pilar pilar--musica">Ouvir cantigas africanas e afro-brasileiras</li>
                  <li className="pilar pilar--livro">Ler livros com personagens negros</li>
                  <li className="pilar pilar--roda">Criar e compartilhar em comunidade</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Na estante + cantiga ---------- */}
      <section className="secao destaques" aria-labelledby="titulo-destaques">
        <div className="container">
          <div className="cabeca-secao">
            <h2 id="titulo-destaques" className="titulo-secao">
              Na estante
            </h2>
            <Link to="/literatura" className="link-seta">
              Ver os 6 livros <Icone nome="seta" tamanho={20} />
            </Link>
          </div>

          <div className="destaques__grade">
            <ul className="cartoes-livro">
              {naEstante.map((livro) => (
                <li key={livro.id}>
                  <Link to={`/literatura#${livro.id}`} className="cartao-livro">
                    <img src={livro.capa} alt="" />
                    <span className="cartao-livro__titulo">{livro.titulo}</span>
                    <span className="cartao-livro__autor">{livro.creditos[0][1]}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <article className="cantiga-da-vez textura textura--noite" aria-labelledby="titulo-cantiga">
              <p className="cantiga-da-vez__rotulo">Cantiga da vez</p>
              <div className="cantiga-da-vez__video">
                <video controls preload="metadata" src={`${cantiga.video}#t=1`}>
                  Seu navegador não consegue tocar este vídeo.
                </video>
              </div>
              <h3 id="titulo-cantiga">
                {cantiga.titulo} <span>· {cantiga.artista}</span>
              </h3>
              <Link to="/musical" className="link-seta link-seta--claro">
                Mais cantigas <Icone nome="seta" tamanho={20} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- Chamada comunidade ---------- */}
      <section className="secao chamada" aria-labelledby="titulo-chamada">
        <div className="container">
          <div className="chamada__cartao textura">
            <div className="chamada__arte">
              <span className="chamada__estampa bolha-2" aria-hidden="true" />
              <img className="chamada__foto bolha" src={fotoRoda.foto} alt={fotoRoda.alt} />
            </div>
            <div className="chamada__texto">
              <p className="olho">Roda</p>
              <h2 id="titulo-chamada">Você também conta histórias.</h2>
              <p>
                Desenhou, escreveu um poema, inventou uma música? Mande para a gente. Os projetos
                aparecem no mural da comunidade.
              </p>
              <Botao para="/comunidade" icone="enviar">
                Enviar meu projeto
              </Botao>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

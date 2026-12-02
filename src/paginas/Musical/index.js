import { useRef, useState } from "react";
import Layout from "../../components/Layout";
import AberturaPagina from "../../components/AberturaPagina";
import Icone from "../../components/Icone";
import { Aviso } from "../../components/Campo";
import cantigas from "../../dados/cantigas";
import "./Musical.css";

// Duração lida do próprio arquivo de vídeo (nada inventado).
function formatarDuracao(seg) {
  if (!seg || !isFinite(seg)) return "";
  const m = Math.floor(seg / 60);
  const s = Math.round(seg % 60);
  return m ? `${m} min ${s ? `${s} s` : ""}`.trim() : `${s} segundos`;
}

/*
  Palco + repertório: um vídeo grande por vez e a lista de cantigas ao lado.
  Mudança em relação ao original: o primeiro vídeo não toca mais sozinho
  (som automático atrapalha leitores de tela e assusta crianças pequenas).
*/
export default function Musical() {
  const [atual, setAtual] = useState(0);
  const [duracoes, setDuracoes] = useState({});
  const palco = useRef(null);
  const cantiga = cantigas[atual];

  function escolher(i) {
    setAtual(i);
    if (palco.current && window.matchMedia("(max-width: 900px)").matches) {
      palco.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <Layout titulo="Cantigas">
      <AberturaPagina cor="musica" icone="musical" olho="Cantigas" titulo="Vamos cantar junto?">
        <p>
          Cantigas africanas e afro-brasileiras para ouvir, dançar e aprender. Escolha uma música
          da lista e aperte o play.
        </p>
      </AberturaPagina>

      <section className="secao" aria-labelledby="titulo-palco">
        <div className="container">
          <Aviso tipo="info" titulo="Os vídeos desta página são provisórios">
            <p>
              Ainda não encontramos vídeos de cantigas africanas e afro-brasileiras com direitos
              autorais liberados. Por isso, usamos outros vídeos enquanto o acervo é montado.
            </p>
          </Aviso>

          <div className="palco-grade">
            <div className="palco textura textura--noite" ref={palco}>
              <h2 id="titulo-palco" className="sr-only">
                Tocando agora
              </h2>
              <div className="palco__tela">
                <video
                  key={cantiga.id}
                  controls
                  preload="metadata"
                  src={`${cantiga.video}#t=0.5`}
                  aria-label={`Vídeo: ${cantiga.titulo}, de ${cantiga.artista}`}
                >
                  Seu navegador não consegue tocar este vídeo.
                </video>
              </div>
              <div className="palco__legenda">
                <span className="palco__disco" aria-hidden="true">
                  <Icone nome="musical" tamanho={28} />
                </span>
                <div>
                  <p className="palco__agora">Tocando agora</p>
                  <p className="palco__titulo">{cantiga.titulo}</p>
                  <p className="palco__artista">{cantiga.artista}</p>
                </div>
              </div>
            </div>

            <div className="repertorio">
              <div className="repertorio__cabeca">
                <h2 className="repertorio__titulo">Repertório</h2>
                <span>{cantigas.length} cantigas</span>
              </div>
              <ul>
                {cantigas.map((c, i) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      className="faixa"
                      aria-pressed={i === atual}
                      onClick={() => escolher(i)}
                    >
                      <span className="faixa__miniatura" aria-hidden="true">
                        <video
                          src={`${c.video}#t=0.5`}
                          preload="metadata"
                          muted
                          tabIndex={-1}
                          onLoadedMetadata={(e) => {
                            const d = e.currentTarget.duration;
                            setDuracoes((x) => ({ ...x, [c.id]: d }));
                          }}
                        />
                      </span>
                      <span className="faixa__info">
                        <span className="faixa__nome">{c.titulo}</span>
                        <span className="faixa__artista">
                          {c.artista}
                          {duracoes[c.id] ? ` · ${formatarDuracao(duracoes[c.id])}` : ""}
                        </span>
                      </span>
                      <span className="faixa__play" aria-hidden="true">
                        <Icone nome={i === atual ? "musical" : "play"} tamanho={20} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

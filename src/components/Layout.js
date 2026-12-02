import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Cabecalho from "./Cabecalho";
import Rodape from "./Rodape";

// Volta ao topo ao trocar de página (o react-router não faz isso sozinho).
function VoltarAoTopo() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout({ titulo, children }) {
  useEffect(() => {
    document.title = titulo
      ? `${titulo} · Ubuntu Cultural Blackzinho`
      : "Ubuntu Cultural Blackzinho";
  }, [titulo]);

  return (
    <>
      <VoltarAoTopo />
      <a className="pular-conteudo" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <Rodape />
    </>
  );
}

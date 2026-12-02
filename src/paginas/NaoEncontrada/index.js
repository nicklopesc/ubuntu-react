import Layout from "../../components/Layout";
import AberturaPagina from "../../components/AberturaPagina";
import Botao from "../../components/Botao";

export default function NaoEncontrada() {
  return (
    <Layout titulo="Página não encontrada">
      <AberturaPagina cor="musica" icone="roda" olho="Ops!" titulo="Essa página saiu da roda">
        <p>O endereço pode ter mudado ou estar escrito errado. Volte para o início e escolha outro caminho.</p>
        <div>
          <Botao para="/" icone="seta">
            Voltar ao início
          </Botao>
        </div>
      </AberturaPagina>
    </Layout>
  );
}

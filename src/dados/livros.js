// Acervo literário. Conteúdo, créditos e fonte mantidos do site original.
// Os PDFs são importados pelo webpack, assim o build publica os arquivos
// e os links de download passam a funcionar.
import capa1 from "../img/livro-1.jpg";
import capa2 from "../img/livro-2.jpg";
import capa3 from "../img/livro-3.jpg";
import capa4 from "../img/livro-4.jpg";
import capa5 from "../img/livro-5.jpg";
import capa6 from "../img/livro-6.jpg";
import pdf1 from "../books/livro-1.pdf";
import pdf2 from "../books/livro-2.pdf";
import pdf3 from "../books/livro-3.pdf";
import pdf4 from "../books/livro-4.pdf";
import pdf5 from "../books/livro-5.pdf";
import pdf6 from "../books/livro-6.pdf";

export const FONTE_LIVROS = "Itaú Cultural · Leia para uma Criança";

const livros = [
  {
    id: "a-descoberta-do-adriel",
    titulo: "A Descoberta do Adriel",
    resumo:
      "Este livro é baseado na história real do Adriel, o garoto que descobriu nos livros um superpoder para superar qualquer obstáculo: a educação.",
    creditos: [
      ["Texto", "Mel Duarte"],
      ["Ilustração", "Lhaiza Morena"],
    ],
    capa: capa1,
    pdf: pdf1,
    tamanho: "27 MB",
  },
  {
    id: "apanhador-de-acalantos",
    titulo: "Apanhador de Acalantos",
    resumo:
      "Este livro é baseado em uma das histórias vencedoras da Olimpíada de Língua Portuguesa de 2019 na categoria Crônica. A garota, da cidade de Catalão, em Goiás, tinha apenas 13 anos quando escreveu a redação.",
    creditos: [
      ["Texto", "Beatriz Pereira Rodrigues"],
      ["Revisão", "Vânia Ribeiro"],
      ["Adaptação", "Carolina Moreyra"],
      ["Ilustração", "Gabriela Martins Peixoto"],
    ],
    capa: capa2,
    pdf: pdf2,
    tamanho: "10,5 MB",
  },
  {
    id: "a-flor-que-chegou-primeiro",
    titulo: "A Flor que Chegou Primeiro",
    resumo:
      "Este livro é baseado na história vencedora da Olimpíada de Língua Portuguesa de 2016 na categoria Crônica.",
    creditos: [
      ["Texto", "Mayara de Aleluia Pereira"],
      ["Revisão", "Elisete Tavares"],
      ["Adaptação", "Jessé Andarilho"],
      ["Ilustração", "Ivy Nunes"],
    ],
    capa: capa3,
    pdf: pdf3,
    tamanho: "2,6 MB",
  },
  {
    id: "a-menina-das-estrelas",
    titulo: "A Menina das Estrelas",
    resumo:
      "Para a Vanessa, um livro foi o começo de um grande sonho: alcançar as estrelas.",
    creditos: [
      ["Texto", "Tulipa Ruiz"],
      ["Ilustração", "Laurent Cardon"],
    ],
    capa: capa4,
    pdf: pdf4,
    tamanho: "5 MB",
  },
  {
    id: "as-bonecas-da-vo-maria",
    titulo: "As Bonecas da Vó Maria",
    resumo:
      "Essa história foi inspirada nas empreendedoras Joyce, Lucia e Cris, proprietárias da loja Preta Pretinha.",
    creditos: [
      ["Texto", "Mel Duarte"],
      ["Ilustração", "Giovana Medeiros"],
    ],
    capa: capa5,
    pdf: pdf5,
    tamanho: "5,5 MB",
  },
  {
    id: "da-janela-de-minas",
    titulo: "Da Janela de Minas",
    resumo:
      "Este livro é baseado em uma das histórias vencedoras da Olimpíada de Língua Portuguesa de 2019 na categoria Poema. A garota, da cidade de Belo Horizonte, Minas Gerais, tinha apenas 12 anos quando escreveu a redação.",
    creditos: [
      ["Texto", "Nicole Rodrigues Florentino"],
      ["Revisão", "Terezinha Lima da Silva"],
      ["Adaptação", "Lulu Lima"],
      ["Ilustração", "Fe Sponchi"],
    ],
    capa: capa6,
    pdf: pdf6,
    tamanho: "10,4 MB",
  },
];

export default livros;

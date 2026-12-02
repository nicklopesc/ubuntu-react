// Projetos da comunidade exibidos na galeria (fotos do site original).
// As fotos originais (4 a 6 MB cada) continuam em src/img; aqui usamos
// cópias redimensionadas para a web. A legenda que estava gravada na
// imagem virou texto, e o recorte da foto esconde a faixa antiga.
import foto1 from "../img/comunidade1-web.jpg";
import foto2 from "../img/comunidade2-web.jpg";
import foto3 from "../img/comunidade3-web.jpg";

const projetos = [
  {
    id: "ana-laura",
    nome: "Ana Laura",
    idade: 7,
    local: "MG",
    foto: foto1,
    alt: "Criança desenhando flores com giz pastel, sentada no chão de madeira ao lado de uma caixa de gizes coloridos.",
  },
  {
    id: "dandara",
    nome: "Dandara",
    idade: 8,
    local: "MG",
    foto: foto2,
    alt: "Menina negra sorridente escrevendo com caneta verde em um cartão, ao lado de um adulto negro que acompanha o desenho.",
  },
  {
    id: "vitoria",
    nome: "Vitória",
    idade: 12,
    local: "MG",
    foto: foto3,
    alt: "Menina negra de cabelo crespo volumoso pintando com aquarela em uma folha branca, concentrada.",
  },
];

export default projetos;

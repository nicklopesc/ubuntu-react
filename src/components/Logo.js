/*
  Marca: Sankofa em forma de coração, símbolo adinkra (povo Akan, Gana).
  Quer dizer "volte e pegue": não é errado voltar para buscar o que ficou
  para trás. Fala de aprender com quem veio antes — memória, ancestralidade
  e histórias passadas adiante, como faz este projeto.
  Uma cor só: usa a cor do texto (currentColor), então funciona em fundo
  claro e escuro.
*/
export default function Logo({ tamanho = 40 }) {
  return (
    <svg
      className="logo"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 34 C12 28 5 22 5 14.5 C5 9 8.5 5.5 13 5.5 C17 5.5 20 8.5 20 12.5 C20 16 17 18 14.6 16.9 C12.6 16 12.8 13 15 12.8" />
      <path d="M20 34 C28 28 35 22 35 14.5 C35 9 31.5 5.5 27 5.5 C23 5.5 20 8.5 20 12.5 C20 16 23 18 25.4 16.9 C27.4 16 27.2 13 25 12.8" />
      <path d="M20 34 C17.5 36.5 13.5 37 12.5 34.6 C11.8 33 13.4 31.8 14.8 32.8" />
      <path d="M20 34 C22.5 36.5 26.5 37 27.5 34.6 C28.2 33 26.6 31.8 25.2 32.8" />
    </svg>
  );
}

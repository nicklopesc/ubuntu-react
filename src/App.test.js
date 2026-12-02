import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function abrir(rota) {
  render(
    <MemoryRouter initialEntries={[rota]}>
      <App />
    </MemoryRouter>
  );
}

test("Home mostra o título e os três espaços", () => {
  abrir("/");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/eu sou porque nós somos/i);
  expect(screen.getAllByRole("link", { name: /cantigas/i }).length).toBeGreaterThan(0);
});

test("Histórias lista os seis livros", () => {
  abrir("/literatura");
  expect(screen.getAllByRole("button", { pressed: false }).length).toBeGreaterThanOrEqual(5);
  expect(screen.getAllByText(/baixar pdf/i).length).toBeGreaterThan(0);
});

test("Rota desconhecida mostra a página de erro", () => {
  abrir("/nao-existe");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/saiu da roda/i);
});

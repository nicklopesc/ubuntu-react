import { Route, Routes } from "react-router-dom";
import "./estilos/tokens.css";
import "./estilos/estampas.css";
import "./estilos/base.css";
import Home from "./paginas/Home";
import Musical from "./paginas/Musical";
import Literatura from "./paginas/Literatura";
import Comunidade from "./paginas/Comunidade";
import NaoEncontrada from "./paginas/NaoEncontrada";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="musical/*" element={<Musical />} />
      <Route path="literatura/*" element={<Literatura />} />
      <Route path="comunidade/*" element={<Comunidade />} />
      <Route path="*" element={<NaoEncontrada />} />
    </Routes>
  );
}

export default App;

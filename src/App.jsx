import { BrowserRouter, Routes, Route } from "react-router-dom"; // Importa o sistema de rotas
import Home from "./pages/Home";
import Lista from "./pages/Lista"; // Importa a página Lista
import Cadastro from "./pages/Cadastro"; // Importa a página Cadastro
import NavBar from "./components/NavBar";

function App() { // Componente principal da aplicação
  return ( // Retorna o layout
    <BrowserRouter> {/* Habilita o uso de rotas na aplicação */}
      <Routes> {/* Define o conjunto de rotas */}
        <Route path="/" element={<Home />} /> {/* Rota da página principal */}
        <Route path="/lista" element={<Lista />} /> {/* Rota da página de listagem */}
        <Route path="/cadastro" element={<Cadastro />} /> {/* Rota da página de cadastro */}
        <Route path="/NavBar" element={<NavBar />} /> {/* Rota da página de cadastro */}
      </Routes>
    </BrowserRouter>
  );
}

export default App; // Exporta o componente App para ser usado em main.jsx
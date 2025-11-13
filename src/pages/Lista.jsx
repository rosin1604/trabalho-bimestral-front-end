import api from "../services/Api";
import { useEffect, useState } from "react";

function Lista() {
  const [dados, setDados] = useState([]); // Todos os dados do back-end
  const [busca, setBusca] = useState(""); // Valor do filtro

  useEffect(() => {
    api.get("/entidades").then(response => setDados(response.data)); // Busca os dados
  }, []);

  // Filtra os dados pelo nome
  const dadosFiltrados = dados.filter(item =>
    item.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <h2>Lista de Entidades</h2>

      {/* Input para buscar */}
      <input
        type="text"
        placeholder="Buscar por nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {/* Lista filtrada */}
      <ul>
        {dadosFiltrados.map(item => (
          <li key={item.id}>{item.nome}</li>
        ))}
      </ul>
    </div>
  );
}

export default Lista;

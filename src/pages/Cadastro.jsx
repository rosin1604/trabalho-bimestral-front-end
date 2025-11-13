import { useState } from "react"; // importa o hook useState do React para gerenciar estados
import Api from "../services/Api"; // importa a instância do Axios configurada no arquivo Api.js para fazer requisições HTTP

function Cadastro() { // declara o componente funcional Cadastro

  const [nome, setNome] = useState(""); // cria um estado "nome" inicializado como vazio; setNome atualiza o estado

  const salvar = async (e) => { // função assíncrona chamada ao enviar o formulário
    e.preventDefault(); // evita que o formulário recarregue a página ao ser enviado
    try {
      await Api.post("/entidades", { nome }); // envia uma requisição POST para o back-end com {nome} no corpo
      alert("Cadastro realizado com sucesso!"); // mostra mensagem de sucesso para o usuário
      setNome(""); // limpa o input após salvar
    } catch (error) {
      alert("Erro ao cadastrar."); // mostra mensagem de erro caso a requisição falhe
    }
  };

  return (
    <form onSubmit={salvar}> {/* formulário que chama a função salvar ao enviar */}
      <input
        type="text" // define que o input é de texto
        placeholder="Nome" // texto que aparece quando o campo está vazio
        value={nome} // valor do input ligado ao estado "nome"
        onChange={(e) => setNome(e.target.value)} // atualiza o estado "nome" ao digitar
      />
      <button type="submit">Salvar</button> {/* botão que envia o formulário */}
    </form>
  );
}

export default Cadastro; // exporta o componente para poder ser usado em outros arquivos

import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/lista">Lista</Link> |{" "}
      <Link to="/cadastro">Cadastro</Link>
    </nav>
  );
}

export default NavBar; // <-- ESSENCIAL
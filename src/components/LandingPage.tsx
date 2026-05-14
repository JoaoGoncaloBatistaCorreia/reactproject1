import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="container text-center mt-5">
      <h1 className="mb-3">IA Assistant</h1>

      <p className="lead mb-4">
        Uma aplicação para fazer perguntas a uma Inteligência Artificial e obter respostas rapidamente.
      </p>

      <div className="d-flex justify-content-center gap-3">
        <Link to="/login" className="btn btn-primary">
          Login
        </Link>

        <Link to="/register" className="btn btn-outline-primary">
          Criar conta
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;
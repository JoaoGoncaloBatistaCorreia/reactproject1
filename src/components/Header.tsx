import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";

function Header() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
      alert("Erro ao terminar sessão.");
    }
  };

  return (
    <div className="row border align-items-center p-2">
        
      <div className="col-6 text-start">
        <img
          src="/logo.png"
          alt="logo"
          width="160"
        />
      </div>

      <div className="col-6 text-end">
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header;
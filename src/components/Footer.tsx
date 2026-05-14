import type { Theme } from "../context/ThemeContext";
import { useTheme } from "../context/ThemeContext";

interface FooterProps {
  setTheme: (theme: Theme) => void;
}

function Footer({ setTheme }: FooterProps) {
  const theme = useTheme();
  return (
    <footer className="row mt-4 border-top align-items-center footer-area">
      <div className="col-3 p-3 border-end">
        <p className="mb-2">Tema atual: {theme}</p>

        <button
          type="button"
          className="btn btn-light me-2"
          onClick={() => setTheme("light")}
        >
          Light
        </button>

        <button
          type="button"
          className="btn btn-dark"
          onClick={() => setTheme("dark")}
        >
          Dark
        </button>
      </div>

      <div className="col-9 text-center py-3">
        <h5 className="fw-bold mb-1">IAFrontEnd</h5>

        <p className="text-secondary mb-2">
          Projeto React com integração de Inteligência Artificial.
        </p>

        <small>© 2026 IAFrontEnd</small>
      </div>
    </footer>
  );
}

export default Footer;
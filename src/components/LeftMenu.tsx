import { Link } from "react-router-dom";

interface ApiRequest {
  question: string;
  responseTime: number;
}

interface LeftMenuProps {
  apiRequests: ApiRequest[];
}

function LeftMenu({ apiRequests }: LeftMenuProps) {
  return (
    <div className="col-3 left-menu">
      <div className="row border p-3">
        <h5>Menu</h5>

        <Link to="/homepage" className="btn btn-outline-primary mb-2">
          Chat IA
        </Link>

        <Link to="/dashboard" className="btn btn-outline-primary mb-2">
          Dashboard
        </Link>
      </div>

      <div className="row border p-3 mt-2">
        <h6>Perguntas registadas</h6>

        {apiRequests.length === 0 ? (
          <p className="text-secondary small mb-0">
            Ainda não foram feitas perguntas.
          </p>
        ) : (
          <ul className="list-group">
            {apiRequests.slice(-5).map((request, index) => (
              <li key={index} className="list-group-item small">
                <strong>Pergunta:</strong>{" "}
                {request.question.length > 35
                  ? request.question.substring(0, 35) + "..."
                  : request.question}

                <br />

                <span className="text-secondary">
                  Tempo: {request.responseTime}s
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default LeftMenu;
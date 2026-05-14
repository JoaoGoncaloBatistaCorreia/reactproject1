import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";

import Header from "./Header";
import LeftMenu from "./LeftMenu";

interface ApiRequest {
  question: string;
  responseTime: number;
}

function Dashboard() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [apiRequests, setApiRequests] = useState<ApiRequest[]>(() => {
    const savedData = sessionStorage.getItem("apiRequests");

    if (savedData) {
      return JSON.parse(savedData) as ApiRequest[];
    }

    return [];
  });

  useEffect(() => {
    const authenticated = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/error");
      } else {
        setLoading(false);
      }
    });

    return () => authenticated();
  }, [navigate]);

  const totalRequests = apiRequests.length;

  const averageTime =
    totalRequests > 0
      ? Number(
          (
            apiRequests.reduce(
              (total, request) => total + request.responseTime,
              0
            ) / totalRequests
          ).toFixed(2)
        )
      : 0;

  function clearDashboard() {
    sessionStorage.removeItem("apiRequests");
    setApiRequests([]);
  }

  if (loading) {
    return <p className="text-center mt-5">A verificar login...</p>;
  }

  return (
    <div className="container-fluid app">
      <Header />

      <div className="row">
        <LeftMenu apiRequests={apiRequests} />

        <div className="col-9 main-area">
          <div className="container mt-4">
            <h2 className="text-center mb-4">Dashboard da API</h2>

            <div className="row mb-4">
              <div className="col-md-6 mb-3">
                <div className="card p-3 text-center shadow-sm">
                  <h5>Total de perguntas feitas</h5>
                  <h2>{totalRequests}</h2>
                </div>
              </div>

              <div className="col-md-6 mb-3">
                <div className="card p-3 text-center shadow-sm">
                  <h5>Tempo médio de resposta</h5>
                  <h2>{averageTime}s</h2>
                </div>
              </div>
            </div>

            <div className="card p-3 shadow-sm">
              <h5 className="mb-3">Perguntas registadas</h5>

              {apiRequests.length === 0 ? (
                <p className="text-secondary mb-0">
                  Ainda não foram feitas perguntas.
                </p>
              ) : (
                <table className="table table-bordered table-striped">
                  <thead>
                    <tr>
                      <th>Pergunta</th>
                      <th>Tempo de resposta</th>
                    </tr>
                  </thead>

                  <tbody>
                    {apiRequests.map((request, index) => (
                      <tr key={index}>
                        <td>{request.question}</td>
                        <td>{request.responseTime}s</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {apiRequests.length > 0 && (
              <div className="text-end mt-3">
                <button className="btn btn-danger" onClick={clearDashboard}>
                  Limpar dados
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
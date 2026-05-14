import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";
import type { Theme } from "../context/ThemeContext";
import { useTheme } from "../context/ThemeContext";

import LeftMenu from "./LeftMenu";
import Header from "./Header";
import Footer from "./Footer";
import AppGemini from "./AppGemini";

interface HomepageProps {
  setTheme: (theme: Theme) => void;
}

interface ApiRequest {
  question: string;
  responseTime: number;
}

function Homepage({ setTheme }: HomepageProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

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

  if (loading) {
    return <p className="text-center mt-5">A verificar login...</p>;
  }

  return (
    <div className={`container-fluid app-${theme}`}>
      <Header />

      <div className="row">
        <LeftMenu apiRequests={apiRequests} />

        <div className="col-9 text-center main-area">
          <AppGemini setApiRequests={setApiRequests} />
        </div>
      </div>

      <Footer setTheme={setTheme} />
    </div>
  );
}

export default Homepage;
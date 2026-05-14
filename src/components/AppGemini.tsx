import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

//const genAI = new GoogleGenerativeAI("AIzaSyAw7z4jmQmlxpUuXBlXreE4Yhs0MHoimHc");

interface Message {
  type: "question" | "answer";
  text: string;
}

interface ApiRequest {
  question: string;
  responseTime: number;
}

interface AppGeminiProps {
  setApiRequests: React.Dispatch<React.SetStateAction<ApiRequest[]>>;
}

function AppGemini({ setApiRequests }: AppGeminiProps) {
  const [prompt, setPrompt] = useState("");
  const [chat, setChat] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  function saveApiRequest(question: string, responseTime: number) {
    setApiRequests((previousRequests) => {
      const updatedRequests = [
        ...previousRequests,
        {
          question: question,
          responseTime: responseTime,
        },
      ];

      sessionStorage.setItem("apiRequests", JSON.stringify(updatedRequests));

      return updatedRequests;
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (prompt.trim() === "") {
      return;
    }

    const question = prompt;
    const startTime = performance.now();

    const newChat: Message[] = [
      ...chat,
      { type: "question", text: question },
    ];

    setChat(newChat);
    setPrompt("");
    setLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
      const result = await model.generateContent(question);
      const answer = result.response.text();

      const endTime = performance.now();
      const responseTime = Number(((endTime - startTime) / 1000).toFixed(2));

      saveApiRequest(question, responseTime);

      setChat([...newChat, { type: "answer", text: answer }]);
    } catch (error) {
      console.error(error);

      const endTime = performance.now();
      const responseTime = Number(((endTime - startTime) / 1000).toFixed(2));

      saveApiRequest(question, responseTime);

      setChat([
        ...newChat,
        { type: "answer", text: "Erro ao gerar resposta." },
      ]);
    }

    setLoading(false);
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Chat IA</h2>

      <div className="border p-3 mb-3" style={{ minHeight: "300px" }}>
        {chat.map((message, index) => (
          <div
            key={index}
            className={
              message.type === "question"
                ? "text-end mb-2"
                : "text-start mb-2"
            }
          >
            <span
              className={
                message.type === "question"
                  ? "bg-dark text-white p-2 rounded d-inline-block"
                  : "bg-light text-dark border p-2 rounded d-inline-block"
              }
              style={{ maxWidth: "70%", whiteSpace: "pre-wrap" }}
            >
              {message.text}
            </span>
          </div>
        ))}

        {loading && (
          <div className="text-start mb-2">
            <span className="bg-light text-dark border p-2 rounded d-inline-block">
              A pensar...
            </span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Escreve a tua pergunta..."
            disabled={loading}
          />

          <button className="btn btn-primary" type="submit" disabled={loading}>
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
}

export default AppGemini;
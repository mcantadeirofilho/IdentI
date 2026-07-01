"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState("");

  function submitFeedback() {
    if (!feedback.trim() || rating === 0) {
      setStatus("Por favor, escreva um feedback e selecione uma nota.");
      return;
    }
    // Exemplo: envio simulado
    const entry = { feedback, rating, date: new Date().toISOString() };
    console.log("Feedback enviado:", entry);

    setStatus("Obrigado pelo seu feedback! Ele foi registrado.");
    setFeedback("");
    setRating(0);
  }

  return (
    <>
      <Header />
      <main className="feedback">
        <h1>Feedback</h1>
        <p>Envie sua avaliação e sugestões para melhorar o IDENTI.</p>

        <section className="rating">
          <h2>Sua Nota</h2>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                onClick={() => setRating(n)}
                style={{
                  cursor: "pointer",
                  color: n <= rating ? "#FFD700" : "#555",
                  fontSize: "24px",
                }}
              >
                ★
              </span>
            ))}
          </div>
        </section>

        <section className="text">
          <h2>Seu Feedback</h2>
          <textarea
            placeholder="Digite suas sugestões ou comentários..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
        </section>

        <Button onClick={submitFeedback}>Enviar Feedback</Button>
        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .feedback {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          textarea {
            width: 100%;
            height: 120px;
            padding: 10px;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
            margin-bottom: 20px;
          }
          .stars {
            margin-bottom: 20px;
          }
          .status {
            margin-top: 20px;
            font-weight: bold;
            color: #D4AF37;
          }
        `}</style>
      </main>
    </>
  );
}
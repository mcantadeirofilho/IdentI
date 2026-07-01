"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function InspirationsPage() {
  const [quotes, setQuotes] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    // Exemplo: frases motivacionais simuladas
    const mockQuotes = [
      "A verdadeira força vem do autoconhecimento.",
      "Cada desafio é uma oportunidade de evolução.",
      "Seu arquétipo é a chave para desbloquear seu potencial.",
      "Pequenos passos constroem grandes jornadas.",
      "Conectar-se com outros amplia sua energia criativa."
    ];
    setQuotes(mockQuotes);
  }, []);

  function nextQuote() {
    setCurrent((prev) => (prev + 1) % quotes.length);
  }

  return (
    <>
      <Header />
      <main className="inspirations">
        <h1>Inspirações</h1>
        <p>Receba frases motivacionais para sua jornada.</p>

        {quotes.length > 0 && (
          <section className="quote">
            <Card title="Mensagem do Dia" description={quotes[current]} />
            <Button onClick={nextQuote}>Próxima Inspiração</Button>
          </section>
        )}

        <style jsx>{`
          .inspirations {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
            text-align: center;
          }
          .quote {
            margin-top: 40px;
          }
        `}</style>
      </main>
    </>
  );
}
"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function HistoryPage() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Exemplo: carregar histórico do localStorage
    const stored = JSON.parse(localStorage.getItem("identi_results") || "[]");
    setResults(stored);
  }, []);

  return (
    <>
      <Header />
      <main className="history">
        <h1>Histórico</h1>
        {results.length === 0 ? (
          <p>Nenhum resultado salvo ainda.</p>
        ) : (
          <div className="grid">
            {results.map((r, i) => (
              <Card
                key={i}
                title={`Resultado ${i + 1}`}
                description={`Dominante: ${r.dominant} | Secundário: ${r.secondary}`}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
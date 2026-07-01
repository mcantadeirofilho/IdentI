"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function ReportsPage() {
  const [user, setUser] = useState({});
  const [results, setResults] = useState({});
  const [reflections, setReflections] = useState({});
  const [status, setStatus] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("identi_user") || "{}");
    const storedResults = JSON.parse(localStorage.getItem("identi_results") || "{}");
    const storedReflections = JSON.parse(localStorage.getItem("identi_coach_reflections") || "{}");

    setUser(storedUser);
    setResults(storedResults);
    setReflections(storedReflections);
  }, []);

  function exportReport() {
    const report = {
      user,
      results,
      reflections,
      generatedAt: new Date().toLocaleString(),
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "identi_report.json";
    a.click();

    setStatus("Relatório exportado com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="reports">
        <h1>Relatórios</h1>
        <p>Visualize seus resultados e reflexões salvos.</p>

        <section className="summary">
          <Card title="Nome" description={user.name || "Não definido"} />
          <Card title="Email" description={user.email || "Não definido"} />
          <Card title="Arquétipo Dominante" description={results.dominant || "Não definido"} />
          <Card title="Arquétipo Secundário" description={results.secondary || "Não definido"} />
        </section>

        <section className="reflections">
          <h2>Reflexões Registradas</h2>
          {Object.keys(reflections).length > 0 ? (
            <ul>
              {Object.entries(reflections).map(([step, answer]) => (
                <li key={step}>
                  <strong>Reflexão {parseInt(step) + 1}:</strong> {answer}
                </li>
              ))}
            </ul>
          ) : (
            <p>Nenhuma reflexão registrada.</p>
          )}
        </section>

        <Button onClick={exportReport}>Exportar Relatório</Button>
        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .reports {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          ul {
            list-style: none;
            padding: 0;
          }
          li {
            margin-bottom: 10px;
            color: #fff;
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
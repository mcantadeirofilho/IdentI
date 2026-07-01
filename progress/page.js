"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function ProgressPage() {
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    // Exemplo: dados simulados de evolução
    const mockProgress = [
      { month: "Janeiro", score: 65 },
      { month: "Fevereiro", score: 72 },
      { month: "Março", score: 80 },
      { month: "Abril", score: 85 },
    ];
    setProgress(mockProgress);
  }, []);

  return (
    <>
      <Header />
      <main className="progress">
        <h1>Progresso</h1>
        <p>Acompanhe sua evolução ao longo do tempo.</p>

        <section className="chart">
          <h2>Gráfico de Evolução</h2>
          <div className="bar-chart">
            {progress.map((p, i) => (
              <div key={i} className="bar">
                <div
                  className="fill"
                  style={{ height: `${p.score}%` }}
                  title={`${p.score}%`}
                ></div>
                <span>{p.month}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="summary">
          <h2>Resumo</h2>
          {progress.map((p, i) => (
            <Card key={i} title={p.month} description={`Pontuação: ${p.score}%`} />
          ))}
        </section>

        <style jsx>{`
          .progress {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          .bar-chart {
            display: flex;
            align-items: flex-end;
            gap: 20px;
            height: 200px;
            margin: 20px 0;
          }
          .bar {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .fill {
            width: 40px;
            background: #D4AF37;
            border-radius: 6px 6px 0 0;
            transition: height 0.3s ease;
          }
          span {
            margin-top: 10px;
            font-weight: bold;
          }
        `}</style>
      </main>
    </>
  );
}
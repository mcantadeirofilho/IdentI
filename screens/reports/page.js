"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function ReportsDashboard() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    // Exemplo: dados simulados de equipe
    const mockData = {
      totalUsers: 12,
      archetypes: {
        "Criador Estratégico": 3,
        "Executor Visionário": 2,
        "Conector Empático": 2,
        "Analista Estruturado": 1,
        "Líder Transformacional": 2,
        "Explorador Adaptativo": 1,
        "Guardião Operacional": 1,
        "Inventor Disruptivo": 0,
      },
      risks: [
        "Excesso de Criadores Estratégicos pode gerar falta de execução.",
        "Poucos Analistas Estruturados — risco de processos frágeis.",
      ],
      strengths: [
        "Alta capacidade de inovação.",
        "Boa diversidade de liderança e empatia.",
      ],
    };

    setReport(mockData);
  }, []);

  if (!report) return <p>Carregando relatório...</p>;

  return (
    <>
      <Header />
      <main className="reports">
        <h1>Relatórios Corporativos</h1>
        <p>Visão geral da equipe e distribuição de arquétipos.</p>

        <section>
          <h2>Resumo</h2>
          <Card
            title="Total de Usuários"
            description={`${report.totalUsers} avaliados`}
          />
        </section>

        <section>
          <h2>Distribuição de Arquétipos</h2>
          <div className="grid">
            {Object.entries(report.archetypes).map(([name, count], i) => (
              <Card key={i} title={name} description={`${count} usuários`} />
            ))}
          </div>
        </section>

        <section>
          <h2>Forças da Equipe</h2>
          <ul>
            {report.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Riscos Identificados</h2>
          <ul>
            {report.risks.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>

        <style jsx>{`
          .reports {
            padding: 40px;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
            margin-top: 20px;
          }
          section {
            margin-top: 40px;
          }
          ul {
            list-style: disc;
            margin-left: 20px;
          }
        `}</style>
      </main>
    </>
  );
}
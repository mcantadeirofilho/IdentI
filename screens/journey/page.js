"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function JourneyPage() {
  const [milestones, setMilestones] = useState([]);

  useEffect(() => {
    // Exemplo: marcos simulados da jornada
    const mockMilestones = [
      { title: "Primeira Avaliação", description: "Você descobriu seu arquétipo dominante." },
      { title: "Modo Coach Ativado", description: "Concluiu 3 reflexões guiadas." },
      { title: "Participação na Comunidade", description: "Compartilhou sua primeira experiência." },
      { title: "Relatório Gerado", description: "Exportou seu primeiro relatório de progresso." },
    ];
    setMilestones(mockMilestones);
  }, []);

  return (
    <>
      <Header />
      <main className="journey">
        <h1>Sua Jornada</h1>
        <p>Acompanhe os marcos e evolução dentro do IDENTI.</p>

        <section className="timeline">
          <div className="grid">
            {milestones.map((m, i) => (
              <Card key={i} title={m.title} description={m.description} />
            ))}
          </div>
        </section>

        <style jsx>{`
          .journey {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          .grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 20px;
            margin-top: 20px;
          }
          section {
            margin-top: 40px;
          }
        `}</style>
      </main>
    </>
  );
}
"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function GamificationPage() {
  const [achievements, setAchievements] = useState([]);
  const [points, setPoints] = useState(0);
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    // Exemplo: dados simulados
    const mockAchievements = [
      { title: "Primeiro Insight", description: "Você completou sua primeira reflexão." },
      { title: "Coach Ativo", description: "Participou de 5 sessões no Modo Coach." },
      { title: "Explorador de Arquétipos", description: "Testou 3 arquétipos diferentes." },
    ];
    setAchievements(mockAchievements);

    setPoints(120);

    const mockRanking = [
      { name: "Ana", points: 200 },
      { name: "Carlos", points: 150 },
      { name: "Você", points: 120 },
    ];
    setRanking(mockRanking);
  }, []);

  return (
    <>
      <Header />
      <main className="gamification">
        <h1>Gamificação</h1>
        <p>Veja suas conquistas, pontos e posição no ranking.</p>

        <section className="points">
          <h2>Seus Pontos</h2>
          <Card title="Pontuação Atual" description={`${points} pontos`} />
        </section>

        <section className="achievements">
          <h2>Conquistas</h2>
          <div className="grid">
            {achievements.map((a, i) => (
              <Card key={i} title={a.title} description={a.description} />
            ))}
          </div>
        </section>

        <section className="ranking">
          <h2>Ranking</h2>
          <div className="grid">
            {ranking.map((r, i) => (
              <Card key={i} title={r.name} description={`${r.points} pontos`} />
            ))}
          </div>
        </section>

        <style jsx>{`
          .gamification {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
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
        `}</style>
      </main>
    </>
  );
}
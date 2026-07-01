"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function RecommendationsPage() {
  const [user, setUser] = useState(null);
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    // Exemplo: carregar usuário
    const stored = JSON.parse(localStorage.getItem("identi_user") || "{}");
    setUser(stored);

    if (stored?.dominant) {
      setRecs(getRecommendations(stored.dominant));
    }
  }, []);

  function getRecommendations(archetype) {
    const base = {
      "Criador Estratégico": [
        { type: "Livro", title: "A Estratégia do Oceano Azul" },
        { type: "Curso", title: "Design Thinking Avançado" },
        { type: "Conteúdo", title: "Podcast sobre inovação" },
      ],
      "Executor Visionário": [
        { type: "Livro", title: "Do Sonho à Realização" },
        { type: "Curso", title: "Gestão Ágil de Projetos" },
        { type: "Conteúdo", title: "Vídeo TED sobre liderança" },
      ],
      "Conector Empático": [
        { type: "Livro", title: "Inteligência Emocional 2.0" },
        { type: "Curso", title: "Comunicação Não Violenta" },
        { type: "Conteúdo", title: "Artigo sobre empatia corporativa" },
      ],
      // ... outros arquétipos
    };
    return base[archetype] || [];
  }

  if (!user) {
    return (
      <>
        <Header />
        <main className="recommendations">
          <h1>Recomendações</h1>
          <p>Nenhum usuário carregado.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="recommendations">
        <h1>Recomendações</h1>
        <p>Sugestões personalizadas para o arquétipo:</p>
        <h2 style={{ color: "#D4AF37" }}>{user.dominant}</h2>

        <div className="grid">
          {recs.map((r, i) => (
            <Card key={i} title={`${r.type}: ${r.title}`} description="Sugestão personalizada" />
          ))}
        </div>

        <style jsx>{`
          .recommendations {
            padding: 40px;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
            margin-top: 20px;
          }
        `}</style>
      </main>
    </>
  );
}
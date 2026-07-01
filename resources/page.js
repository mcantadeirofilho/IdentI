"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function ResourcesPage() {
  const [user, setUser] = useState(null);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("identi_user") || "{}");
    setUser(stored);

    if (stored?.dominant) {
      setResources(getResources(stored.dominant));
    }
  }, []);

  function getResources(archetype) {
    const base = {
      "Criador Estratégico": [
        { type: "Artigo", title: "Como transformar ideias em inovação" },
        { type: "Vídeo", title: "Workshop de criatividade aplicada" },
        { type: "Guia", title: "Planejamento estratégico para inovadores" },
      ],
      "Executor Visionário": [
        { type: "Artigo", title: "Liderança orientada para resultados" },
        { type: "Vídeo", title: "Gestão ágil em grandes projetos" },
        { type: "Guia", title: "Checklist de execução eficiente" },
      ],
      "Conector Empático": [
        { type: "Artigo", title: "Empatia como diferencial competitivo" },
        { type: "Vídeo", title: "Comunicação não violenta na prática" },
        { type: "Guia", title: "Construindo equipes colaborativas" },
      ],
      // ... outros arquétipos
    };
    return base[archetype] || [];
  }

  if (!user) {
    return (
      <>
        <Header />
        <main className="resources">
          <h1>Recursos</h1>
          <p>Nenhum usuário carregado.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="resources">
        <h1>Recursos</h1>
        <p>Materiais extras para o arquétipo:</p>
        <h2 style={{ color: "#D4AF37" }}>{user.dominant}</h2>

        <div className="grid">
          {resources.map((r, i) => (
            <Card key={i} title={`${r.type}: ${r.title}`} description="Material recomendado" />
          ))}
        </div>

        <style jsx>{`
          .resources {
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
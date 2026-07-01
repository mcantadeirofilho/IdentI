"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { getDailyInsight } from "@/lib/logic/insights";

export default function CoachPage() {
  const [user, setUser] = useState(null);
  const [insight, setInsight] = useState("");

  useEffect(() => {
    // Exemplo: carregar usuário do localStorage
    const stored = JSON.parse(localStorage.getItem("identi_user") || "{}");
    setUser(stored);

    if (stored?.dominant) {
      setInsight(getDailyInsight(stored.dominant));
    }
  }, []);

  if (!user) {
    return (
      <>
        <Header />
        <main className="coach">
          <h1>Modo Coach</h1>
          <p>Nenhum usuário carregado.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="coach">
        <h1>Modo Coach</h1>
        <p>Insights diários para o arquétipo:</p>
        <h2 style={{ color: "#D4AF37" }}>{user.dominant}</h2>

        <Card title="Insight do Dia" description={insight} />

        <Button onClick={() => setInsight(getDailyInsight(user.dominant))}>
          Novo Insight
        </Button>

        <style jsx>{`
          .coach {
            padding: 40px;
            text-align: center;
          }
          h2 {
            margin-bottom: 20px;
          }
        `}</style>
      </main>
    </>
  );
}
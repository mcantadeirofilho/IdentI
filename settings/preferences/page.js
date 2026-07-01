"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function PreferencesSettingsPage() {
  const [preferences, setPreferences] = useState({
    feedbackStyle: "positivo",
    coachIntensity: "moderado",
    reportFrequency: "mensal",
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("identi_preferences") || "{}");
    if (Object.keys(stored).length > 0) setPreferences(stored);
  }, []);

  function savePreferences() {
    localStorage.setItem("identi_preferences", JSON.stringify(preferences));
    setStatus("Preferências salvas com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="preferences">
        <h1>Configurações de Preferências</h1>
        <p>Ajuste estilo de feedback, intensidade do coach e frequência de relatórios.</p>

        <section className="feedback">
          <h2>Estilo de Feedback</h2>
          <select
            value={preferences.feedbackStyle}
            onChange={(e) =>
              setPreferences({ ...preferences, feedbackStyle: e.target.value })
            }
          >
            <option value="positivo">Positivo</option>
            <option value="direto">Direto</option>
            <option value="equilibrado">Equilibrado</option>
          </select>
        </section>

        <section className="coach">
          <h2>Intensidade do Coach</h2>
          <select
            value={preferences.coachIntensity}
            onChange={(e) =>
              setPreferences({ ...preferences, coachIntensity: e.target.value })
            }
          >
            <option value="leve">Leve</option>
            <option value="moderado">Moderado</option>
            <option value="intenso">Intenso</option>
          </select>
        </section>

        <section className="reports">
          <h2>Frequência de Relatórios</h2>
          <select
            value={preferences.reportFrequency}
            onChange={(e) =>
              setPreferences({ ...preferences, reportFrequency: e.target.value })
            }
          >
            <option value="semanal">Semanal</option>
            <option value="mensal">Mensal</option>
            <option value="trimestral">Trimestral</option>
          </select>
        </section>

        <Button onClick={savePreferences}>Salvar Preferências</Button>
        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .preferences {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          select {
            width: 100%;
            padding: 10px;
            margin-top: 10px;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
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
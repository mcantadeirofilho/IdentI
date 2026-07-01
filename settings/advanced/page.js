"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function AdvancedSettingsPage() {
  const [status, setStatus] = useState("");

  function exportData() {
    const user = localStorage.getItem("identi_user");
    const results = localStorage.getItem("identi_results");
    const coach = localStorage.getItem("identi_coach_reflections");

    const data = { user, results, coach };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "identi_data.json";
    a.click();

    setStatus("Dados exportados com sucesso!");
  }

  function resetProfile() {
    localStorage.removeItem("identi_user");
    localStorage.removeItem("identi_results");
    localStorage.removeItem("identi_coach_reflections");
    setStatus("Perfil resetado. Todos os dados foram apagados.");
  }

  function connectIntegration() {
    // Simulação de integração externa
    setStatus("Integração com serviço externo ativada!");
  }

  return (
    <>
      <Header />
      <main className="advanced">
        <h1>Configurações Avançadas</h1>
        <p>Gerencie exportação de dados, reset de perfil e integrações externas.</p>

        <section className="export">
          <h2>Exportar Dados</h2>
          <Button onClick={exportData}>Exportar em JSON</Button>
        </section>

        <section className="reset">
          <h2>Resetar Perfil</h2>
          <Button onClick={resetProfile}>Resetar Dados</Button>
        </section>

        <section className="integration">
          <h2>Integrações Externas</h2>
          <Button onClick={connectIntegration}>Conectar Serviço</Button>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .advanced {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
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
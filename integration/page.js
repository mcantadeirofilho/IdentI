"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function IntegrationsPage() {
  const [status, setStatus] = useState("");

  function connectIntegration(service) {
    // Exemplo: integração simulada
    setStatus(`Integração com ${service} ativada com sucesso!`);
  }

  return (
    <>
      <Header />
      <main className="integrations">
        <h1>Integrações</h1>
        <p>Conecte o IDENTI às suas ferramentas favoritas.</p>

        <div className="grid">
          <Card
            title="Slack"
            description="Receba notificações e insights diretamente no Slack."
          />
          <Button onClick={() => connectIntegration("Slack")}>Conectar Slack</Button>

          <Card
            title="Trello"
            description="Transforme insights em tarefas organizadas no Trello."
          />
          <Button onClick={() => connectIntegration("Trello")}>Conectar Trello</Button>

          <Card
            title="Google Calendar"
            description="Agende sessões e receba lembretes no seu calendário."
          />
          <Button onClick={() => connectIntegration("Google Calendar")}>
            Conectar Google Calendar
          </Button>
        </div>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .integrations {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          .grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 30px;
            margin-top: 20px;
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
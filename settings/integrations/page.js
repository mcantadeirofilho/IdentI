"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function IntegrationsSettingsPage() {
  const [integrations, setIntegrations] = useState({
    calendar: false,
    email: false,
    productivityApp: false,
  });
  const [status, setStatus] = useState("");

  function toggleIntegration(type) {
    const updated = { ...integrations, [type]: !integrations[type] };
    setIntegrations(updated);
    localStorage.setItem("identi_integrations", JSON.stringify(updated));
    setStatus(`Integração de ${type} ${updated[type] ? "ativada" : "desativada"}.`);
  }

  return (
    <>
      <Header />
      <main className="integrations">
        <h1>Configurações de Integrações</h1>
        <p>Conecte o IDENTI a serviços externos para ampliar sua experiência.</p>

        <section className="options">
          <label>
            <input
              type="checkbox"
              checked={integrations.calendar}
              onChange={() => toggleIntegration("calendar")}
            />
            Conectar ao Calendário
          </label>

          <label>
            <input
              type="checkbox"
              checked={integrations.email}
              onChange={() => toggleIntegration("email")}
            />
            Conectar ao Email
          </label>

          <label>
            <input
              type="checkbox"
              checked={integrations.productivityApp}
              onChange={() => toggleIntegration("productivityApp")}
            />
            Conectar a Plataforma de Produtividade
          </label>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .integrations {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          label {
            display: block;
            margin-top: 15px;
            color: #D4AF37;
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
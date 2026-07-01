"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function NotificationsSettingsPage() {
  const [notifications, setNotifications] = useState({
    evaluationReminders: true,
    communityUpdates: true,
    inspirationDaily: false,
    systemAlerts: true,
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("identi_notifications") || "{}");
    if (Object.keys(stored).length > 0) setNotifications(stored);
  }, []);

  function saveNotifications() {
    localStorage.setItem("identi_notifications", JSON.stringify(notifications));
    setStatus("Configurações de notificações salvas com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="notifications">
        <h1>Configurações de Notificações</h1>
        <p>Escolha quais alertas e lembretes deseja receber.</p>

        <section className="options">
          <label>
            <input
              type="checkbox"
              checked={notifications.evaluationReminders}
              onChange={() =>
                setNotifications({
                  ...notifications,
                  evaluationReminders: !notifications.evaluationReminders,
                })
              }
            />
            Lembretes de avaliação de arquétipos
          </label>

          <label>
            <input
              type="checkbox"
              checked={notifications.communityUpdates}
              onChange={() =>
                setNotifications({
                  ...notifications,
                  communityUpdates: !notifications.communityUpdates,
                })
              }
            />
            Atualizações da comunidade
          </label>

          <label>
            <input
              type="checkbox"
              checked={notifications.inspirationDaily}
              onChange={() =>
                setNotifications({
                  ...notifications,
                  inspirationDaily: !notifications.inspirationDaily,
                })
              }
            />
            Inspirações diárias
          </label>

          <label>
            <input
              type="checkbox"
              checked={notifications.systemAlerts}
              onChange={() =>
                setNotifications({
                  ...notifications,
                  systemAlerts: !notifications.systemAlerts,
                })
              }
            />
            Alertas do sistema
          </label>
        </section>

        <Button onClick={saveNotifications}>Salvar Configurações</Button>
        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .notifications {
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
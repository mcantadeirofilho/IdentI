"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    // Exemplo: notificações simuladas
    const mock = [
      { title: "Novo Insight Diário", description: "Seu arquétipo Criador Estratégico está em alta energia hoje." },
      { title: "Sessão Coach", description: "Agendada para amanhã às 10h." },
      { title: "Conquista Desbloqueada", description: "Você completou 5 reflexões no Modo Coach." },
    ];
    setNotifications(mock);
  }, []);

  function clearNotifications() {
    setNotifications([]);
    setStatus("Todas as notificações foram limpas.");
  }

  return (
    <>
      <Header />
      <main className="notifications">
        <h1>Notificações</h1>
        <p>Gerencie seus alertas e lembretes internos.</p>

        <div className="grid">
          {notifications.length > 0 ? (
            notifications.map((n, i) => (
              <Card key={i} title={n.title} description={n.description} />
            ))
          ) : (
            <p>Nenhuma notificação disponível.</p>
          )}
        </div>

        <section className="actions">
          <Button onClick={clearNotifications}>Limpar Notificações</Button>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .notifications {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          .grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 20px;
            margin-top: 20px;
          }
          .actions {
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
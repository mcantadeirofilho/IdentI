"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function DashboardPage() {
  const [user, setUser] = useState({});
  const [results, setResults] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("identi_user") || "{}");
    const storedResults = JSON.parse(localStorage.getItem("identi_results") || "{}");
    const storedNotifications = JSON.parse(localStorage.getItem("identi_notifications") || "{}");

    setUser(storedUser);
    setResults(storedResults);

    // Exemplo de notificações simuladas
    const mockNotifications = [
      "Nova inspiração disponível!",
      "Você tem uma reflexão pendente no Modo Coach.",
      "Seu relatório mensal está pronto para exportação.",
    ];
    setNotifications(storedNotifications.mock || mockNotifications);
  }, []);

  function clearNotifications() {
    setNotifications([]);
    setStatus("Notificações limpas!");
  }

  return (
    <>
      <Header />
      <main className="dashboard">
        <h1>Dashboard</h1>
        <p>Visão geral do seu perfil e progresso.</p>

        <section className="profile">
          <h2>Perfil</h2>
          <Card title="Nome" description={user.name || "Não definido"} />
          <Card title="Email" description={user.email || "Não definido"} />
        </section>

        <section className="results">
          <h2>Resultados</h2>
          <Card title="Arquétipo Dominante" description={results.dominant || "Não definido"} />
          <Card title="Arquétipo Secundário" description={results.secondary || "Não definido"} />
        </section>

        <section className="notifications">
          <h2>Notificações</h2>
          {notifications.length > 0 ? (
            <ul>
              {notifications.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          ) : (
            <p>Sem notificações no momento.</p>
          )}
          <Button onClick={clearNotifications}>Limpar Notificações</Button>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .dashboard {
            padding: 40px;
            max-width: 900px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          ul {
            list-style: none;
            padding: 0;
          }
          li {
            margin-bottom: 10px;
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
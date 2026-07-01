"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function AdminDashboardPage() {
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    // Exemplo: dados simulados
    const mockUsers = [
      { name: "Ana", archetype: "Criador Estratégico", role: "Usuário" },
      { name: "Carlos", archetype: "Executor Visionário", role: "Usuário" },
      { name: "Beatriz", archetype: "Conector Empático", role: "Admin" },
    ];
    setUsers(mockUsers);

    const mockReports = [
      { title: "Relatório Mensal", description: "Resumo de arquétipos e crescimento." },
      { title: "Engajamento", description: "Participação na comunidade e insights." },
    ];
    setReports(mockReports);
  }, []);

  function resetSystem() {
    localStorage.clear();
    alert("Sistema resetado. Todos os dados locais foram apagados.");
  }

  return (
    <>
      <Header />
      <main className="admin">
        <h1>Admin Dashboard</h1>
        <p>Visão geral de usuários e relatórios.</p>

        <section className="users">
          <h2>Usuários</h2>
          <div className="grid">
            {users.map((u, i) => (
              <Card key={i} title={u.name} description={`Arquétipo: ${u.archetype} | Role: ${u.role}`} />
            ))}
          </div>
        </section>

        <section className="reports">
          <h2>Relatórios</h2>
          <div className="grid">
            {reports.map((r, i) => (
              <Card key={i} title={r.title} description={r.description} />
            ))}
          </div>
        </section>

        <section className="settings">
          <h2>Configurações Globais</h2>
          <Button onClick={resetSystem}>Resetar Sistema</Button>
        </section>

        <style jsx>{`
          .admin {
            padding: 40px;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
            margin-top: 20px;
          }
          section {
            margin-top: 40px;
          }
        `}</style>
      </main>
    </>
  );
}
"use client";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <>
      <Header />
      <main className="dashboard">
        <h1>Painel Principal</h1>
        <p>Escolha uma opção para começar:</p>

        <div className="grid">
          <Link href="/quiz">
            <Card
              title="Quiz"
              description="Responda 97 perguntas e descubra seu arquétipo."
            />
          </Link>

          <Link href="/history">
            <Card
              title="Histórico"
              description="Veja seus resultados anteriores e evolução."
            />
          </Link>

          <Link href="/compare">
            <Card
              title="Comparação"
              description="Compare seu arquétipo com amigos ou equipes."
            />
          </Link>

          <Link href="/settings">
            <Card
              title="Configurações"
              description="Ajuste tema, notificações e preferências."
            />
          </Link>
        </div>

        <style jsx>{`
          .dashboard {
            padding: 40px;
            text-align: center;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
            margin-top: 40px;
          }
        `}</style>
      </main>
    </>
  );
}
"use client";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

// Exemplo simples usando Chart.js
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(Title, Tooltip, Legend, BarElement, ArcElement, CategoryScale, LinearScale);

export default function AnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Exemplo: dados simulados
    const mockData = {
      archetypes: {
        "Criador Estratégico": 5,
        "Executor Visionário": 3,
        "Conector Empático": 4,
        "Analista Estruturado": 2,
        "Líder Transformacional": 3,
        "Explorador Adaptativo": 2,
        "Guardião Operacional": 1,
        "Inventor Disruptivo": 1,
      },
      growth: [5, 10, 15, 20, 30, 40], // evolução mensal
    };
    setData(mockData);
  }, []);

  if (!data) return <p>Carregando métricas...</p>;

  const archetypeLabels = Object.keys(data.archetypes);
  const archetypeValues = Object.values(data.archetypes);

  const pieData = {
    labels: archetypeLabels,
    datasets: [
      {
        data: archetypeValues,
        backgroundColor: [
          "#D4AF37",
          "#FFD700",
          "#C0C0C0",
          "#8B0000",
          "#006400",
          "#1E90FF",
          "#800080",
          "#FF8C00",
        ],
      },
    ],
  };

  const barData = {
    labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
    datasets: [
      {
        label: "Crescimento de Usuários",
        data: data.growth,
        backgroundColor: "#D4AF37",
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="analytics">
        <h1>Analytics</h1>
        <p>Visualize métricas e evolução dos arquétipos.</p>

        <section>
          <h2>Distribuição de Arquétipos</h2>
          <Pie data={pieData} />
        </section>

        <section>
          <h2>Crescimento Mensal</h2>
          <Bar data={barData} />
        </section>

        <section>
          <h2>Resumo</h2>
          <Card
            title="Total de Usuários"
            description={`${archetypeValues.reduce((a, b) => a + b, 0)} cadastrados`}
          />
        </section>

        <style jsx>{`
          .analytics {
            padding: 40px;
          }
          section {
            margin-top: 40px;
          }
        `}</style>
      </main>
    </>
  );
}
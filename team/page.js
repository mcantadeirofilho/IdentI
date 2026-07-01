"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function TeamPage() {
  const [team, setTeam] = useState([]);
  const [newMember, setNewMember] = useState({ name: "", archetype: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    // Exemplo: equipe simulada
    const mockTeam = [
      { name: "Ana", archetype: "Criador Estratégico" },
      { name: "Carlos", archetype: "Executor Visionário" },
      { name: "Beatriz", archetype: "Conector Empático" },
    ];
    setTeam(mockTeam);
  }, []);

  function addMember() {
    if (!newMember.name || !newMember.archetype) {
      setStatus("Preencha nome e arquétipo antes de adicionar.");
      return;
    }
    setTeam([...team, newMember]);
    setNewMember({ name: "", archetype: "" });
    setStatus("Membro adicionado com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="team">
        <h1>Equipe</h1>
        <p>Gerencie os membros da sua equipe e seus arquétipos.</p>

        <section className="add-member">
          <h2>Adicionar Membro</h2>
          <input
            type="text"
            placeholder="Nome"
            value={newMember.name}
            onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Arquétipo"
            value={newMember.archetype}
            onChange={(e) => setNewMember({ ...newMember, archetype: e.target.value })}
          />
          <Button onClick={addMember}>Adicionar</Button>
          {status && <p className="status">{status}</p>}
        </section>

        <section className="members">
          <h2>Membros da Equipe</h2>
          <div className="grid">
            {team.map((m, i) => (
              <Card key={i} title={m.name} description={`Arquétipo: ${m.archetype}`} />
            ))}
          </div>
        </section>

        <style jsx>{`
          .team {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          .add-member {
            margin-bottom: 40px;
          }
          input {
            display: block;
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
          }
          .status {
            margin-top: 10px;
            font-weight: bold;
            color: #D4AF37;
          }
        `}</style>
      </main>
    </>
  );
}
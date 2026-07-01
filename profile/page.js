"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function ProfilePage() {
  const [user, setUser] = useState({ name: "", email: "", bio: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("identi_user") || "{}");
    if (Object.keys(storedUser).length > 0) setUser(storedUser);
  }, []);

  function saveProfile() {
    localStorage.setItem("identi_user", JSON.stringify(user));
    setStatus("Perfil atualizado com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="profile">
        <h1>Meu Perfil</h1>
        <p>Visualize e edite suas informações pessoais.</p>

        <section className="info">
          <Card title="Nome" description={user.name || "Não definido"} />
          <Card title="Email" description={user.email || "Não definido"} />
          <Card title="Bio" description={user.bio || "Não definida"} />
        </section>

        <section className="edit">
          <h2>Editar Informações</h2>
          <input
            type="text"
            placeholder="Nome"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
          <textarea
            placeholder="Escreva uma breve bio..."
            value={user.bio}
            onChange={(e) => setUser({ ...user, bio: e.target.value })}
          />
          <Button onClick={saveProfile}>Salvar Perfil</Button>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .profile {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          input, textarea {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
          }
          textarea {
            height: 100px;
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
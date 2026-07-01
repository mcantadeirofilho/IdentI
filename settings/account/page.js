"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function AccountSettingsPage() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("identi_user") || "{}");
    if (storedUser.email) setEmail(storedUser.email);
  }, []);

  function updateEmail() {
    const user = JSON.parse(localStorage.getItem("identi_user") || "{}");
    user.email = email;
    localStorage.setItem("identi_user", JSON.stringify(user));
    setStatus("Email atualizado com sucesso!");
  }

  function updatePassword() {
    if (!newPassword || newPassword.length < 6) {
      setStatus("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    localStorage.setItem("identi_password", newPassword);
    setStatus("Senha redefinida com sucesso!");
    setNewPassword("");
  }

  function deleteAccount() {
    localStorage.clear();
    setStatus("Conta excluída. Todos os dados foram apagados.");
  }

  return (
    <>
      <Header />
      <main className="account">
        <h1>Configurações da Conta</h1>
        <p>Gerencie email, senha e exclusão da conta.</p>

        <section className="email">
          <h2>Alterar Email</h2>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button onClick={updateEmail}>Atualizar Email</Button>
        </section>

        <section className="password">
          <h2>Redefinir Senha</h2>
          <input
            type="password"
            placeholder="Nova senha"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <Button onClick={updatePassword}>Redefinir Senha</Button>
        </section>

        <section className="delete">
          <h2>Excluir Conta</h2>
          <Button onClick={deleteAccount}>Excluir Conta</Button>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .account {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          input {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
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
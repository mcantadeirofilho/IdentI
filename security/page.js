"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function SecurityPage() {
  const [password, setPassword] = useState("");
  const [twoFA, setTwoFA] = useState(false);
  const [status, setStatus] = useState("");

  function updatePassword() {
    if (password.length < 6) {
      setStatus("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    // Exemplo: atualização simulada
    localStorage.setItem("identi_password", password);
    setStatus("Senha atualizada com sucesso!");
    setPassword("");
  }

  function toggleTwoFA() {
    setTwoFA(!twoFA);
    localStorage.setItem("identi_2fa", JSON.stringify(!twoFA));
    setStatus(!twoFA ? "Autenticação em dois fatores ativada." : "Autenticação em dois fatores desativada.");
  }

  return (
    <>
      <Header />
      <main className="security">
        <h1>Segurança</h1>
        <p>Gerencie sua senha e autenticação em dois fatores.</p>

        <section className="password">
          <h2>Alterar Senha</h2>
          <input
            type="password"
            placeholder="Nova senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button onClick={updatePassword}>Atualizar Senha</Button>
        </section>

        <section className="twofa">
          <h2>Autenticação em Dois Fatores (2FA)</h2>
          <Button onClick={toggleTwoFA}>
            {twoFA ? "Desativar 2FA" : "Ativar 2FA"}
          </Button>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .security {
            padding: 40px;
            max-width: 600px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          input {
            width: 100%;
            padding: 10px;
            margin-bottom: 10px;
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
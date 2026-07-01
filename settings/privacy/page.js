"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function PrivacySettingsPage() {
  const [privacy, setPrivacy] = useState({
    showProfile: true,
    shareData: false,
    consentEmails: true,
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("identi_privacy") || "{}");
    if (stored.showProfile !== undefined) setPrivacy(stored);
  }, []);

  function savePrivacy() {
    localStorage.setItem("identi_privacy", JSON.stringify(privacy));
    setStatus("Configurações de privacidade salvas com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="privacy">
        <h1>Configurações de Privacidade</h1>
        <p>Controle como seus dados são usados e exibidos.</p>

        <section className="options">
          <label>
            <input
              type="checkbox"
              checked={privacy.showProfile}
              onChange={() =>
                setPrivacy({ ...privacy, showProfile: !privacy.showProfile })
              }
            />
            Tornar meu perfil visível para outros usuários
          </label>

          <label>
            <input
              type="checkbox"
              checked={privacy.shareData}
              onChange={() =>
                setPrivacy({ ...privacy, shareData: !privacy.shareData })
              }
            />
            Permitir compartilhamento de dados para pesquisas internas
          </label>

          <label>
            <input
              type="checkbox"
              checked={privacy.consentEmails}
              onChange={() =>
                setPrivacy({ ...privacy, consentEmails: !privacy.consentEmails })
              }
            />
            Receber comunicações e emails do IDENTI
          </label>
        </section>

        <Button onClick={savePrivacy}>Salvar Configurações</Button>
        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .privacy {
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
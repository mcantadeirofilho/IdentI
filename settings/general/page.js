"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function GeneralSettingsPage() {
  const [language, setLanguage] = useState("pt-BR");
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("identi_general") || "{}");
    if (stored.language) setLanguage(stored.language);
    if (stored.theme) setTheme(stored.theme);
    if (stored.notifications !== undefined) setNotifications(stored.notifications);
  }, []);

  function saveSettings() {
    const settings = { language, theme, notifications };
    localStorage.setItem("identi_general", JSON.stringify(settings));
    setStatus("Configurações salvas com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="general">
        <h1>Configurações Gerais</h1>
        <p>Personalize idioma, tema e notificações.</p>

        <section className="language">
          <h2>Idioma</h2>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="pt-BR">Português (Brasil)</option>
            <option value="en-US">English (US)</option>
            <option value="es-ES">Español</option>
          </select>
        </section>

        <section className="theme">
          <h2>Tema</h2>
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="dark">Escuro</option>
            <option value="light">Claro</option>
          </select>
        </section>

        <section className="notifications">
          <h2>Notificações</h2>
          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
            Ativar notificações internas
          </label>
        </section>

        <Button onClick={saveSettings}>Salvar Configurações</Button>
        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .general {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          select {
            width: 100%;
            padding: 10px;
            margin-top: 10px;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
          }
          label {
            display: block;
            margin-top: 10px;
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
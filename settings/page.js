"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <>
      <Header />
      <main className="settings">
        <h1>Configurações</h1>

        <div className="option">
          <label>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            Tema Escuro
          </label>
        </div>

        <div className="option">
          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
            Notificações Diárias
          </label>
        </div>

        <Button onClick={() => alert("Configurações salvas!")}>
          Salvar Configurações
        </Button>
      </main>
    </>
  );
}
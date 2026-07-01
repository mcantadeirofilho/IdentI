"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function CustomizationSettingsPage() {
  const [customization, setCustomization] = useState({
    primaryColor: "#D4AF37",
    layoutStyle: "grid",
    cardStyle: "rounded",
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("identi_customization") || "{}");
    if (Object.keys(stored).length > 0) setCustomization(stored);
  }, []);

  function saveCustomization() {
    localStorage.setItem("identi_customization", JSON.stringify(customization));
    setStatus("Personalização salva com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="customization">
        <h1>Configurações de Personalização</h1>
        <p>Defina cores, layout e estilo dos cards.</p>

        <section className="color">
          <h2>Cor Primária</h2>
          <input
            type="color"
            value={customization.primaryColor}
            onChange={(e) =>
              setCustomization({ ...customization, primaryColor: e.target.value })
            }
          />
        </section>

        <section className="layout">
          <h2>Layout</h2>
          <select
            value={customization.layoutStyle}
            onChange={(e) =>
              setCustomization({ ...customization, layoutStyle: e.target.value })
            }
          >
            <option value="grid">Grade</option>
            <option value="list">Lista</option>
          </select>
        </section>

        <section className="cards">
          <h2>Estilo dos Cards</h2>
          <select
            value={customization.cardStyle}
            onChange={(e) =>
              setCustomization({ ...customization, cardStyle: e.target.value })
            }
          >
            <option value="rounded">Arredondado</option>
            <option value="square">Quadrado</option>
            <option value="shadow">Com sombra</option>
          </select>
        </section>

        <Button onClick={saveCustomization}>Salvar Personalização</Button>
        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .customization {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          input[type="color"] {
            width: 60px;
            height: 40px;
            border: none;
            cursor: pointer;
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
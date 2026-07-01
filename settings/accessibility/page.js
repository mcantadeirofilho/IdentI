"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function AccessibilitySettingsPage() {
  const [accessibility, setAccessibility] = useState({
    fontSize: "medium",
    highContrast: false,
    voiceReading: false,
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("identi_accessibility") || "{}");
    if (Object.keys(stored).length > 0) setAccessibility(stored);
  }, []);

  function saveAccessibility() {
    localStorage.setItem("identi_accessibility", JSON.stringify(accessibility));
    setStatus("Configurações de acessibilidade salvas com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="accessibility">
        <h1>Configurações de Acessibilidade</h1>
        <p>Ajuste opções para tornar sua experiência mais confortável.</p>

        <section className="font-size">
          <h2>Tamanho da Fonte</h2>
          <select
            value={accessibility.fontSize}
            onChange={(e) =>
              setAccessibility({ ...accessibility, fontSize: e.target.value })
            }
          >
            <option value="small">Pequeno</option>
            <option value="medium">Médio</option>
            <option value="large">Grande</option>
          </select>
        </section>

        <section className="contrast">
          <h2>Contraste</h2>
          <label>
            <input
              type="checkbox"
              checked={accessibility.highContrast}
              onChange={() =>
                setAccessibility({ ...accessibility, highContrast: !accessibility.highContrast })
              }
            />
            Ativar alto contraste
          </label>
        </section>

        <section className="voice">
          <h2>Leitura em Voz Alta</h2>
          <label>
            <input
              type="checkbox"
              checked={accessibility.voiceReading}
              onChange={() =>
                setAccessibility({ ...accessibility, voiceReading: !accessibility.voiceReading })
              }
            />
            Ativar leitura em voz alta
          </label>
        </section>

        <Button onClick={saveAccessibility}>Salvar Configurações</Button>
        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .accessibility {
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
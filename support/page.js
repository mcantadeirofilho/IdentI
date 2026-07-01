"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function SupportPage() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function sendMessage() {
    if (!message.trim()) return;
    // Exemplo: envio simulado
    setStatus("Mensagem enviada ao suporte. Responderemos em breve!");
    setMessage("");
  }

  const faqs = [
    {
      question: "Como funciona o teste de arquétipos?",
      answer: "Você responde 97 perguntas e o sistema calcula seus arquétipos dominantes e secundários."
    },
    {
      question: "Posso usar o IDENTI em equipes?",
      answer: "Sim, há relatórios corporativos e dashboards para gestão de equipes."
    },
    {
      question: "O que está incluso no plano premium?",
      answer: "Relatórios avançados, modo Coach, integrações externas e suporte prioritário."
    },
  ];

  return (
    <>
      <Header />
      <main className="support">
        <h1>Suporte</h1>
        <p>Precisa de ajuda? Veja o FAQ ou envie uma mensagem.</p>

        <section className="faq">
          <h2>FAQ</h2>
          <div className="grid">
            {faqs.map((f, i) => (
              <Card key={i} title={f.question} description={f.answer} />
            ))}
          </div>
        </section>

        <section className="contact">
          <h2>Contato</h2>
          <textarea
            placeholder="Digite sua mensagem para o suporte..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button onClick={sendMessage}>Enviar</Button>
          {status && <p className="status">{status}</p>}
        </section>

        <style jsx>{`
          .support {
            padding: 40px;
          }
          .faq {
            margin-bottom: 40px;
          }
          .grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 20px;
          }
          textarea {
            width: 100%;
            height: 120px;
            padding: 10px;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
            margin-bottom: 10px;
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
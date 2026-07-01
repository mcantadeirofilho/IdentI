"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function sendMessage() {
    if (!form.name || !form.email || !form.message) {
      setStatus("Preencha todos os campos antes de enviar.");
      return;
    }
    // Simulação de envio
    console.log("Mensagem enviada:", form);
    setStatus("Mensagem enviada com sucesso! Entraremos em contato em breve.");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <>
      <Header />
      <main className="contact">
        <h1>Contato</h1>
        <p>Envie suas dúvidas, sugestões ou feedback para nossa equipe.</p>

        <section className="form">
          <label>Nome</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <label>Mensagem</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
          />

          <Button onClick={sendMessage}>Enviar</Button>
          {status && <p className="status">{status}</p>}
        </section>

        <style jsx>{`
          .contact {
            padding: 40px;
            max-width: 600px;
            margin: 0 auto;
          }
          label {
            display: block;
            margin-top: 15px;
            font-weight: bold;
            color: #D4AF37;
          }
          input, textarea {
            width: 100%;
            padding: 10px;
            margin-top: 5px;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
          }
          textarea {
            height: 120px;
          }
          .status {
            margin-top: 15px;
            font-weight: bold;
            color: #D4AF37;
          }
        `}</style>
      </main>
    </>
  );
}
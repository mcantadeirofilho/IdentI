"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function PaymentsPage() {
  const [status, setStatus] = useState("");

  async function payStripe() {
    // Exemplo: integração simulada
    setStatus("Pagamento via Stripe iniciado...");
    // Aqui você chamaria sua API Next.js que cria uma sessão de checkout Stripe
  }

  async function payPayPal() {
    setStatus("Pagamento via PayPal iniciado...");
    // Aqui você chamaria sua API Next.js que cria uma ordem PayPal
  }

  return (
    <>
      <Header />
      <main className="payments">
        <h1>Assinatura Premium</h1>
        <p>Desbloqueie relatórios avançados, modo Coach e integrações corporativas.</p>

        <section className="plans">
          <Card
            title="Plano Premium"
            description="Acesso ilimitado a todas as funcionalidades do IDENTI."
          />
          <div className="options">
            <Button onClick={payStripe}>Pagar com Stripe</Button>
            <Button onClick={payPayPal}>Pagar com PayPal</Button>
          </div>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .payments {
            padding: 40px;
            text-align: center;
          }
          .plans {
            margin-top: 40px;
          }
          .options {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 20px;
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
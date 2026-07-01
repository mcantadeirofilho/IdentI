"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function HelpPage() {
  const [faqs] = useState([
    {
      question: "Como descubro meu arquétipo dominante?",
      answer: "Você pode realizar o teste na seção de avaliação. O resultado será salvo no seu perfil."
    },
    {
      question: "Posso alterar meu arquétipo depois?",
      answer: "Sim, você pode refazer o teste e atualizar seu perfil a qualquer momento."
    },
    {
      question: "O que é o Modo Coach?",
      answer: "É uma funcionalidade que guia você com perguntas e reflexões personalizadas."
    },
    {
      question: "Como exporto meus dados?",
      answer: "Na seção de Configurações Avançadas, há a opção de exportar seus dados em formato JSON."
    }
  ]);

  return (
    <>
      <Header />
      <main className="help">
        <h1>Ajuda</h1>
        <p>Encontre respostas rápidas e suporte para usar o IDENTI.</p>

        <section className="guide">
          <h2>Guia Rápido</h2>
          <ul>
            <li>Acesse seu perfil para editar dados pessoais e arquétipos.</li>
            <li>Use o Dashboard para ver métricas e atalhos principais.</li>
            <li>Explore a Comunidade para compartilhar experiências.</li>
            <li>Ative o Modo Coach para reflexões guiadas.</li>
          </ul>
        </section>

        <section className="faqs">
          <h2>FAQs</h2>
          <div className="grid">
            {faqs.map((f, i) => (
              <Card key={i} title={f.question} description={f.answer} />
            ))}
          </div>
        </section>

        <style jsx>{`
          .help {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          .guide ul {
            list-style: disc;
            padding-left: 20px;
            margin-top: 10px;
          }
          .grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 20px;
            margin-top: 20px;
          }
          section {
            margin-top: 40px;
          }
        `}</style>
      </main>
    </>
  );
}
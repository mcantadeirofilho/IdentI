"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function CoachModePage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const reflections = [
    "Qual foi o maior aprendizado que você teve esta semana?",
    "Que desafio recente trouxe crescimento pessoal para você?",
    "Como você pode aplicar seu arquétipo dominante em uma situação prática?",
    "O que você pode fazer amanhã para se aproximar de seus objetivos?",
  ];

  function nextStep() {
    if (step < reflections.length - 1) {
      setStep(step + 1);
    } else {
      setFinished(true);
      localStorage.setItem("identi_coach_reflections", JSON.stringify(answers));
    }
  }

  return (
    <>
      <Header />
      <main className="coach">
        <h1>Modo Coach</h1>
        <p>Responda às reflexões para aprofundar seu autoconhecimento.</p>

        {!finished ? (
          <section className="reflection">
            <Card
              title={`Reflexão ${step + 1}`}
              description={reflections[step]}
            />
            <textarea
              placeholder="Escreva sua resposta..."
              value={answers[step] || ""}
              onChange={(e) => setAnswers({ ...answers, [step]: e.target.value })}
            />
            <Button onClick={nextStep}>
              {step < reflections.length - 1 ? "Próxima Reflexão" : "Finalizar"}
            </Button>
          </section>
        ) : (
          <section className="summary">
            <h2>Parabéns!</h2>
            <p>Você concluiu o ciclo de reflexões. Suas respostas foram salvas e podem ser consultadas em relatórios.</p>
          </section>
        )}

        <style jsx>{`
          .coach {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          textarea {
            width: 100%;
            height: 120px;
            padding: 10px;
            margin: 20px 0;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
          }
        `}</style>
      </main>
    </>
  );
}
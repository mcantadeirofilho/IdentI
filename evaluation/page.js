"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";
import Card from "@/components/Card";

export default function EvaluationPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const questions = [
    "Você prefere criar novas ideias ou executar planos já definidos?",
    "Em uma equipe, você costuma assumir papel de liderança ou apoio?",
    "Você valoriza mais inovação ou estabilidade?",
    "Quando enfrenta desafios, você busca colaboração ou resolve sozinho?",
  ];

  function nextStep() {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      calculateResult();
    }
  }

  function calculateResult() {
    // Simulação simples de resultado
    const dominant = "Criador Estratégico";
    const secondary = "Conector Empático";
    const evaluation = { dominant, secondary };

    localStorage.setItem("identi_results", JSON.stringify(evaluation));
    setResult(evaluation);
  }

  return (
    <>
      <Header />
      <main className="evaluation">
        <h1>Avaliação de Arquétipos</h1>
        <p>Responda às perguntas para descobrir seu perfil.</p>

        {!result ? (
          <section className="quiz">
            <Card title={`Pergunta ${step + 1}`} description={questions[step]} />
            <textarea
              placeholder="Digite sua resposta..."
              value={answers[step] || ""}
              onChange={(e) => setAnswers({ ...answers, [step]: e.target.value })}
            />
            <Button onClick={nextStep}>
              {step < questions.length - 1 ? "Próxima" : "Finalizar"}
            </Button>
          </section>
        ) : (
          <section className="result">
            <h2>Resultado</h2>
            <Card
              title="Arquétipo Dominante"
              description={result.dominant}
            />
            <Card
              title="Arquétipo Secundário"
              description={result.secondary}
            />
            <p>Seu resultado foi salvo e pode ser consultado no seu perfil.</p>
          </section>
        )}

        <style jsx>{`
          .evaluation {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          textarea {
            width: 100%;
            height: 100px;
            padding: 10px;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
            margin: 20px 0;
          }
        `}</style>
      </main>
    </>
  );
}
"use client";
import { useState } from "react";
import questions from "@/lib/questions";
import QuizEngine from "@/lib/quizEngine";
import { useRouter } from "next/navigation";

const engine = new QuizEngine();

export default function QuizPage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);

  const question = questions[index];

  function answer(a) {
    engine.answer(a);
    if (engine.isFinished(questions)) {
      router.push(`/result?scores=${JSON.stringify(engine.scores)}`);
    } else {
      setIndex(index + 1);
    }
  }

  return (
    <main className="quiz">
      <h2>{question.text}</h2>
      {question.answers.map((a, i) => (
        <button key={i} className="answer" onClick={() => answer(a)}>
          {a.text}
        </button>
      ))}
    </main>
  );
}
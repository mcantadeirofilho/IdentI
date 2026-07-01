"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function LearningPage() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("identi_user") || "{}");
    setUser(stored);

    if (stored?.dominant) {
      setCourses(getCourses(stored.dominant));
    }
  }, []);

  function getCourses(archetype) {
    const base = {
      "Criador Estratégico": [
        { title: "Curso de Inovação Disruptiva", description: "Aprenda a transformar ideias em negócios." },
        { title: "Trilha de Design Thinking", description: "Ferramentas práticas para criar soluções criativas." },
      ],
      "Executor Visionário": [
        { title: "Curso de Gestão Ágil", description: "Domine metodologias ágeis para execução eficiente." },
        { title: "Trilha de Liderança Visionária", description: "Desenvolva habilidades para transformar sonhos em ação." },
      ],
      "Conector Empático": [
        { title: "Curso de Comunicação Não Violenta", description: "Melhore suas relações interpessoais." },
        { title: "Trilha de Inteligência Emocional", description: "Aprimore sua empatia e colaboração." },
      ],
      // ... outros arquétipos
    };
    return base[archetype] || [];
  }

  function enroll(course) {
    alert(`Você se inscreveu em: ${course.title}`);
  }

  if (!user) {
    return (
      <>
        <Header />
        <main className="learning">
          <h1>Aprendizado</h1>
          <p>Nenhum usuário carregado.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="learning">
        <h1>Aprendizado</h1>
        <p>Cursos e trilhas recomendados para o arquétipo:</p>
        <h2 style={{ color: "#D4AF37" }}>{user.dominant}</h2>

        <div className="grid">
          {courses.map((c, i) => (
            <div key={i} className="course">
              <Card title={c.title} description={c.description} />
              <Button onClick={() => enroll(c)}>Inscrever-se</Button>
            </div>
          ))}
        </div>

        <style jsx>{`
          .learning {
            padding: 40px;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-top: 20px;
          }
          .course {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
        `}</style>
      </main>
    </>
  );
}
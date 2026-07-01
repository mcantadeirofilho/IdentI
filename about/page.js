"use client";
import Header from "@/components/Header";
import Card from "@/components/Card";

export default function AboutPage() {
  const mission = "Ajudar pessoas e organizações a descobrirem seus arquétipos, promovendo autoconhecimento, colaboração e inovação.";
  const vision = "Ser a principal plataforma de desenvolvimento humano e organizacional baseada em arquétipos, reconhecida globalmente.";
  const values = [
    "Autenticidade — respeitamos a singularidade de cada indivíduo.",
    "Colaboração — acreditamos na força das conexões humanas.",
    "Inovação — buscamos constantemente novas formas de evoluir.",
    "Empatia — valorizamos relações saudáveis e construtivas.",
    "Excelência — entregamos qualidade em cada detalhe."
  ];

  return (
    <>
      <Header />
      <main className="about">
        <h1>Sobre o IDENTI</h1>
        <p>Conheça nossa missão, visão e valores.</p>

        <section className="mission">
          <Card title="Missão" description={mission} />
        </section>

        <section className="vision">
          <Card title="Visão" description={vision} />
        </section>

        <section className="values">
          <h2>Valores</h2>
          <ul>
            {values.map((v, i) => (
              <li key={i}>{v}</li>
            ))}
          </ul>
        </section>

        <style jsx>{`
          .about {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          .values ul {
            list-style: disc;
            padding-left: 20px;
            margin-top: 10px;
          }
          section {
            margin-top: 40px;
          }
        `}</style>
      </main>
    </>
  );
}
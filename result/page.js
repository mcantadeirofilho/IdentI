import ArchetypeEngine from "@/lib/archetypeEngine";
import archetypes from "@/lib/archetypes";

export default function ResultPage({ searchParams }) {
  const scores = JSON.parse(searchParams.scores);
  const engine = new ArchetypeEngine(scores, archetypes);

  const dominant = engine.getDominant();
  const secondary = engine.getSecondary();

  return (
    <main className="result">
      <h1>Seu Arquétipo</h1>
      <h2>{dominant.name}</h2>
      <p>Arquétipo Secundário: {secondary.name}</p>
    </main>
  );
}
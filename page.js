import Link from "next/link";

export default function Home() {
  return (
    <main className="hero">
      <h1>IDENTI</h1>
      <p>Descubra quem você nasceu para ser.</p>
      <Link href="/quiz" className="btn">Começar Agora</Link>
    </main>
  );
}
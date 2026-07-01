"use client";
import Link from "next/link";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function WelcomePage() {
  return (
    <>
      <Header />
      <main className="welcome">
        <section className="hero">
          <h1 className="logo">IDENTI</h1>
          <p className="slogan">Descubra quem você nasceu para ser.</p>
          <Link href="/dashboard">
            <Button>Começar</Button>
          </Link>
        </section>

        <style jsx>{`
          .welcome {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 80vh;
            text-align: center;
          }
          .hero {
            max-width: 600px;
          }
          .logo {
            font-size: 64px;
            font-weight: bold;
            color: #D4AF37;
            margin-bottom: 20px;
          }
          .slogan {
            font-size: 20px;
            color: #fff;
            margin-bottom: 40px;
          }
        `}</style>
      </main>
    </>
  );
}
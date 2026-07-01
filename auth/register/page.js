"use client";
import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { app } from "@/lib/firebase";
import Header from "@/components/Header";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const auth = getAuth(app);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function register() {
    await createUserWithEmailAndPassword(auth, email, password);
    router.push("/dashboard");
  }

  return (
    <>
      <Header />
      <main className="register">
        <h1>Criar Conta</h1>
        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button onClick={register}>Registrar</Button>
      </main>
    </>
  );
}
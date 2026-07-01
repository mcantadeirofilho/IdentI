"use client";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Button from "@/components/Button";
import { getAuth, signInWithPopup, GoogleAuthProvider, OAuthProvider } from "firebase/auth";
import { app } from "@/lib/firebase"; // inicialização do Firebase

export default function LoginPage() {
  const router = useRouter();
  const auth = getAuth(app);

  async function loginGoogle() {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    router.push("/dashboard");
  }

  async function loginApple() {
    const provider = new OAuthProvider("apple.com");
    await signInWithPopup(auth, provider);
    router.push("/dashboard");
  }

  return (
    <>
      <Header />
      <main className="login">
        <h1>Entrar</h1>
        <p>Escolha uma forma de login:</p>
        <div className="options">
          <Button onClick={loginGoogle}>Entrar com Google</Button>
          <Button onClick={loginApple}>Entrar com Apple</Button>
        </div>
      </main>
    </>
  );
}
"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";

"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function ComparePage() {
  const [userResult, setUserResult] = useState(null);
  const [friendResult, setFriendResult] = useState(null);

  function compare() {
    if (!userResult || !friendResult) return "Selecione dois resultados.";
    return `Você (${userResult.dominant}) e seu amigo (${friendResult.dominant}) têm ${userResult.dominant === friendResult.dominant ? "o mesmo arquétipo dominante" : "arquétipos diferentes"}.`;
  }

  return (
    <>
      <Header />
      <main className="compare">
        <h1>Comparação</h1>
        <p>Selecione dois resultados para comparar.</p>

        {/* Exemplo simplificado: inputs manuais */}
        <input
          type="text"
          placeholder="Seu arquétipo dominante"
          onChange={(e) => setUserResult({ dominant: e.target.value })}
        />
        <input
          type="text"
          placeholder="Arquétipo do amigo"
          onChange={(e) => setFriendResult({ dominant: e.target.value })}
        />

        <Button onClick={() => alert(compare())}>Comparar</Button>
      </main>
    </>
  );
}
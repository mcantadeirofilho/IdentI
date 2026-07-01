"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";
import Card from "@/components/Card";

export default function CommunityPage() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("identi_community") || "[]");
    setPosts(storedPosts);
  }, []);

  function addPost() {
    if (!newPost.trim()) {
      setStatus("Digite uma mensagem antes de publicar.");
      return;
    }
    const updatedPosts = [
      ...posts,
      { text: newPost, date: new Date().toLocaleString() },
    ];
    setPosts(updatedPosts);
    localStorage.setItem("identi_community", JSON.stringify(updatedPosts));
    setNewPost("");
    setStatus("Publicação adicionada com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="community">
        <h1>Comunidade IDENTI</h1>
        <p>Compartilhe experiências e inspire outros usuários.</p>

        <section className="new-post">
          <textarea
            placeholder="Escreva sua mensagem..."
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
          />
          <Button onClick={addPost}>Publicar</Button>
        </section>

        <section className="feed">
          <h2>Feed da Comunidade</h2>
          {posts.length > 0 ? (
            posts.map((p, i) => (
              <Card key={i} title={`Post ${i + 1}`} description={`${p.text} — ${p.date}`} />
            ))
          ) : (
            <p>Nenhuma publicação ainda. Seja o primeiro a compartilhar!</p>
          )}
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .community {
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          textarea {
            width: 100%;
            height: 100px;
            padding: 10px;
            margin: 10px 0;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
          }
          section {
            margin-top: 30px;
          }
          .status {
            margin-top: 20px;
            font-weight: bold;
            color: #D4AF37;
          }
        `}</style>
      </main>
    </>
  );
}
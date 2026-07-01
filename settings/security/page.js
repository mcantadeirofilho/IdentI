"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Button from "@/components/Button";

export default function SecuritySettingsPage() {
  const [password, setPassword] = useState("");
  const [twoFA, setTwoFA] = useState(false);
  const [permissions, setPermissions] = useState({
    shareProfile: false,
    allowDataExport: true,
  });
  const [status, setStatus] = useState("");

  function updatePassword() {
    if (!password || password.length < 6) {
      setStatus("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    localStorage.setItem("identi_password", password);
    setStatus("Senha atualizada com sucesso!");
    setPassword("");
  }

  function toggleTwoFA() {
    setTwoFA(!twoFA);
    localStorage.setItem("identi_2fa", JSON.stringify(!twoFA));
    setStatus(`Autenticação em dois fatores ${!twoFA ? "desativada" : "ativada"}.`);
  }

  function updatePermissions() {
    localStorage.setItem("identi_permissions", JSON.stringify(permissions));
    setStatus("Permissões atualizadas com sucesso!");
  }

  return (
    <>
      <Header />
      <main className="security">
        <h1>Configurações de Segurança</h1>
        <p>Gerencie senha, autenticação e permissões de acesso.</p>

        <section className="password">
          <h2>Alterar Senha</h2>
          <input
            type="password"
            placeholder="Nova senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button onClick={updatePassword}>Atualizar Senha</Button>
        </section>

        <section className="twofa">
          <h2>Autenticação em Dois Fatores</h2>
          <Button onClick={toggleTwoFA}>
            {twoFA ? "Desativar 2FA" : "Ativar 2FA"}
          </Button>
        </section>

        <section className="permissions">
          <h2>Permissões</h2>
          <label>
            <input
              type="checkbox"
              checked={permissions.shareProfile}
              onChange={() =>
                setPermissions({ ...permissions, shareProfile: !permissions.shareProfile })
              }
            />
            Permitir compartilhamento de perfil
          </label>
          <label>
            <input
              type="checkbox"
              checked={permissions.allowDataExport}
              onChange={() =>
                setPermissions({ ...permissions, allowDataExport: !permissions.allowDataExport })
              }
            />
            Permitir exportação de dados
          </label>
          <Button onClick={updatePermissions}>Salvar Permissões</Button>
        </section>

        {status && <p className="status">{status}</p>}

        <style jsx>{`
          .security {
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
          }
          section {
            margin-top: 30px;
          }
          input[type="password"] {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            border: 1px solid #D4AF37;
            border-radius: 6px;
            background: #1A1A1A;
            color: #fff;
          }
          label {
            display: block;
            margin-top: 10px;
            color: #D4AF37;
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
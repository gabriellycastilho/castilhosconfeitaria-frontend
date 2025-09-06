import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Componente de login do administrador
// Permite que o administrador faça login usando email e senha
// Armazena o token de autenticação no localStorage
// Redireciona para o painel do admin após login bem-sucedido


export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const API_URL = process.env.REACT_APP_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const resposta = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      const data = await resposta.json();

      if (!resposta.ok) {
        setErro(data.error || "Erro ao fazer login");
        return;
      }

      // Salva token no localStorage
      localStorage.setItem("token", data.token);

      // Redireciona para o painel do admin
      navigate("/admin");
    } catch (error) {
      console.error("Erro no login:", error);
      setErro("Erro no servidor. Tente novamente.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "5rem auto", textAlign: "center" }}>
      <h1>Login do Admin</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </div>
        {erro && <p style={{ color: "red" }}>{erro}</p>}
        <button
          type="submit"
          style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
        >
          Entrar
        </button>
      </form>
    </div>
  );
}


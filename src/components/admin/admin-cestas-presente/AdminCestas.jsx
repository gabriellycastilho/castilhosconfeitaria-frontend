import { useEffect, useState } from "react";
import BotaoVoltar from "../../botoes/botao-voltar/BotaoVoltar";
import "./admin-cestas.css";

// Componente para gerenciar cestas de presente no painel administrativo
// Permite criar, editar e deletar cestas
// Utiliza fetch para interagir com a API backend
// Inclui formulários para adicionar e editar cestas
// Exibe uma tabela com as cestas existentes e ações para cada uma

export default function AdminCestas() {
  const [cestas, setCestas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [novaCesta, setNovaCesta] = useState({ nome: "", descricao: "", preco: "" });
  const [editandoId, setEditandoId] = useState(null);
  const [cestaEditando, setCestaEditando] = useState({ nome: "", descricao: "", preco: "" });

  const token = localStorage.getItem("token");
  const API_URL = process.env.REACT_APP_API_URL;

  // Buscar cestas
  const fetchCestas = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/cestas`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCestas(data);
    } catch (err) {
      console.error("Erro ao carregar cestas:", err);
      setCestas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCestas();
  }, []);

  // Criar nova cesta
  const criarCesta = async () => {
    if (!novaCesta.nome || !novaCesta.preco) {
      alert("Preencha o nome e o preço da cesta");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/cestas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(novaCesta),
      });

      if (!res.ok) throw new Error("Erro ao criar cesta");

      alert("Cesta criada com sucesso!");
      setNovaCesta({ nome: "", descricao: "", preco: "" });
      fetchCestas();
    } catch (err) {
      alert("Erro ao criar cesta");
    }
  };

  // Começar edição
  const começarEdicao = (cesta) => {
    setEditandoId(cesta.id);
    setCestaEditando({
      nome: cesta.nome,
      descricao: cesta.descricao,
      preco: cesta.preco,
    });
  };

  // Cancelar edição
  const cancelarEdicao = () => {
    setEditandoId(null);
    setCestaEditando({ nome: "", descricao: "", preco: "" });
  };

  // Salvar edição
  const salvarEdicao = async (id) => {
    if (!cestaEditando.nome || !cestaEditando.preco) {
      alert("Preencha nome e preço");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/cestas/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cestaEditando),
      });

      if (!res.ok) throw new Error("Erro ao atualizar cesta");

      alert("Cesta atualizada!");
      cancelarEdicao();
      fetchCestas();
    } catch (err) {
      alert("Erro ao atualizar cesta");
    }
  };

  // Deletar cesta
  const deletarCesta = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir esta cesta?")) return;

    try {
      const res = await fetch(`${API_URL}/cestas/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Erro ao deletar cesta");

      alert("Cesta excluída com sucesso!");
      fetchCestas();
    } catch (err) {
      alert("Erro ao excluir cesta");
    }
  };

  if (loading) return <p className="loading-msg">Carregando cestas...</p>;

  return (
    <div className="admin-cestas-container">
      <BotaoVoltar />
      <h2 className="admin-cestas-title">Gerenciar Cestas de Presente</h2>

      {/* Criar nova cesta */}
      <section className="form-criar-cesta">
        <h3>Adicionar nova cesta</h3>
        <input
          type="text"
          placeholder="Nome"
          value={novaCesta.nome}
          onChange={(e) => setNovaCesta({ ...novaCesta, nome: e.target.value })}
        />
        <input
          type="text"
          placeholder="Descrição"
          value={novaCesta.descricao}
          onChange={(e) => setNovaCesta({ ...novaCesta, descricao: e.target.value })}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Preço"
          value={novaCesta.preco}
          onChange={(e) => setNovaCesta({ ...novaCesta, preco: e.target.value })}
        />
        <button className="btn-criar-cesta" onClick={criarCesta}>✅ Adicionar cesta</button>
      </section>

      {/* Lista de cestas */}
      <h3 className="lista-cestas-title">Lista de cestas</h3>
      <table className="cestas-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {cestas.map((cesta) => (
            <tr className="cesta-row" key={cesta.id}>
              <td>{cesta.id}</td>
              <td>
                {editandoId === cesta.id ? (
                  <input
                    value={cestaEditando.nome}
                    onChange={(e) => setCestaEditando({ ...cestaEditando, nome: e.target.value })}
                  />
                ) : (
                  cesta.nome
                )}
              </td>
              <td>
                {editandoId === cesta.id ? (
                  <input
                    value={cestaEditando.descricao}
                    onChange={(e) => setCestaEditando({ ...cestaEditando, descricao: e.target.value })}
                  />
                ) : (
                  cesta.descricao
                )}
              </td>
              <td>
                {editandoId === cesta.id ? (
                  <input
                    type="number"
                    step="0.01"
                    value={cestaEditando.preco}
                    onChange={(e) => setCestaEditando({ ...cestaEditando, preco: e.target.value })}
                  />
                ) : (
                  `R$ ${parseFloat(cesta.preco).toFixed(2)}`
                )}
              </td>
              <td className="acoes-cesta-cell">
                {editandoId === cesta.id ? (
                  <>
                    <button className="btn-salvar" onClick={() => salvarEdicao(cesta.id)}>💾 Salvar</button>
                    <button className="btn-cancelar" onClick={cancelarEdicao}>❌ Cancelar</button>
                  </>
                ) : (
                  <>
                    <button className="btn-editar" onClick={() => começarEdicao(cesta)}>✏️ Editar</button>
                    <button className="btn-deletar" onClick={() => deletarCesta(cesta.id)}>🗑️ Deletar</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {cestas.length === 0 && <p className="nenhuma-cesta-msg">Nenhuma cesta cadastrada</p>}
    </div>
  );
}
    

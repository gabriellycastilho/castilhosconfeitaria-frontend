import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import BotaoVoltar from "../../botoes/botao-voltar/BotaoVoltar";
import "./admin-depoimentos.css";

export default function AdminDepoimentos() {
  const [depoimentos, setDepoimentos] = useState([]);

  const API_URL = process.env.REACT_APP_API_URL;


  const fetchDepoimentos = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/admin/depoimentos`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDepoimentos(data);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao carregar depoimentos");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este depoimento?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/admin/depoimentos/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        toast.success("Depoimento excluído!");
        setDepoimentos(depoimentos.filter((d) => d.id !== id));
      } else {
        toast.error("Erro ao excluir depoimento");
      }
    } catch (err) {
      console.error(err);
      toast.error("Erro de conexão");
    }
  };

  useEffect(() => {
    fetchDepoimentos();
  }, []);

  return (
  <div className="admin-depoimentos-container">
     <BotaoVoltar />
    <h1 className="admin-depoimentos-title">Gerenciar Depoimentos</h1>

    {depoimentos.length === 0 ? (
      <p className="nenhum-depoimento-msg">Nenhum depoimento encontrado.</p>
    ) : (
      <table className="depoimentos-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Depoimento</th>
            <th>Estrelas</th>
            <th>Data</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {depoimentos.map((dep) => (
            <tr key={dep.id} className="depoimento-row">
              <td data-label="Nome">{dep.nome}</td>
              <td data-label="Depoimento">{dep.texto}</td>
              <td data-label="Estrelas">{dep.estrelas}</td>
              <td data-label="Data">{new Date(dep.criado_em).toLocaleDateString()}</td>
              <td data-label="Ações" className="acoes-depoimento-cell">
                <button
                  onClick={() => handleDelete(dep.id)}
                  className="btn-excluir-depoimento"
                >
                  🗑️ Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);
}


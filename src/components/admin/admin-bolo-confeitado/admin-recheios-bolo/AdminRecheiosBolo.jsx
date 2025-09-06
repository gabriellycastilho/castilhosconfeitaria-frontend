import { useEffect, useState } from "react";
import BotaoVoltar from "../../../botoes/botao-voltar/BotaoVoltar";
import "./admin-recheios-bolo.css"; 

export default function AdminRecheios() {
  const [recheios, setRecheios] = useState([]);
  const [loading, setLoading] = useState(true);

  const [novoRecheio, setNovoRecheio] = useState({ recheio: "", tipo: "" });
  const [editandoId, setEditandoId] = useState(null);
  const [recheioEditando, setRecheioEditando] = useState({ recheio: "", tipo: "" });
  const [precoPorTipo, setPrecoPorTipo] = useState({ tradicional: "", especial: "" });
  const [precoEditandoTipo, setPrecoEditandoTipo] = useState(null);

  const token = localStorage.getItem("token");
  const baseURL = process.env.REACT_APP_API_URL; // aqui você usa a variável de ambiente

  // Criar recheio
  const criarRecheio = async () => {
    if (!novoRecheio.recheio || !novoRecheio.tipo) {
      alert("Preencha o nome e o tipo do recheio");
      return;
    }

    try {
      const res = await fetch(`${baseURL}/recheios-bolo`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(novoRecheio),
      });
      if (!res.ok) throw new Error("Erro ao criar recheio");
      alert("Recheio criado com sucesso!");
      setNovoRecheio({ recheio: "", tipo: "" });
      fetchRecheios();
    } catch (error) {
      alert("Erro ao criar recheio");
    }
  };

  // Buscar recheios
  const fetchRecheios = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${baseURL}/recheios/com-preco`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setRecheios(data);

      const precos = {};
      data.forEach((r) => {
        precos[r.tipo] = r.preco_por_kg.toString();
      });
      setPrecoPorTipo({
        tradicional: precos.tradicional || "",
        especial: precos.especial || "",
      });
    } catch (error) {
      alert("Erro ao carregar recheios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecheios();
  }, []);

  // Edição nome/tipo
  const começarEdicao = (r) => {
    setEditandoId(r.recheio_id);
    setRecheioEditando({ recheio: r.nome_recheio, tipo: r.tipo });
  };

  const cancelarEdicao = () => {
    setEditandoId(null);
    setRecheioEditando({ recheio: "", tipo: "" });
  };

  const salvarEdicaoRecheio = async (id) => {
    if (!recheioEditando.recheio || !recheioEditando.tipo) {
      alert("Preencha nome e tipo");
      return;
    }

    try {
      const res = await fetch(`${baseURL}/recheios-bolo/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(recheioEditando),
      });
      if (!res.ok) throw new Error("Erro ao salvar recheio");
      alert("Recheio atualizado!");
      cancelarEdicao();
      fetchRecheios();
    } catch (error) {
      alert("Erro ao atualizar recheio");
    }
  };

  // Edição de preço por tipo
  const começarEdicaoPreco = (tipo) => {
    setPrecoEditandoTipo(tipo);
  };

  const cancelarEdicaoPreco = () => {
    setPrecoEditandoTipo(null);
  };

  const salvarEdicaoPreco = async (tipo) => {
    const valor = precoPorTipo[tipo];
    if (!valor || isNaN(parseFloat(valor))) {
      alert("Informe um preço válido");
      return;
    }

    try {
      const res = await fetch(`${baseURL}/precos-recheio/atualizar-por-tipo`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          tipo,
          preco_por_kg: parseFloat(valor),
        }),
      });
      if (!res.ok) throw new Error("Erro ao salvar preço");
      alert(`Preço dos ${tipo} atualizado!`);
      cancelarEdicaoPreco();
      fetchRecheios();
    } catch (error) {
      alert("Erro ao atualizar preço");
    }
  };

  // Deletar recheio
  const deletarRecheio = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este recheio?")) return;

    try {
      const res = await fetch(`${baseURL}/recheios-bolo/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Erro ao excluir recheio");
      alert("Recheio excluído com sucesso!");
      fetchRecheios();
    } catch (error) {
      alert("Erro ao excluir recheio");
    }
  };

  if (loading) return <p>Carregando recheios...</p>;

  return (
    <div className="admin-recheios-container">
      <BotaoVoltar />
      <h2 className="admin-recheios-title">Gerenciar Bolos Confeitados</h2>

      <div className="admin-secoes-lado-a-lado">
        {/* Criar recheio */}
        <section className="form-adicionar-recheio form-recheio">
          <h3>Adicionar novo recheio</h3>
          <input
            type="text"
            placeholder="Nome do recheio"
            value={novoRecheio.recheio}
            onChange={(e) =>
              setNovoRecheio({ ...novoRecheio, recheio: e.target.value })
            }
            className="input-recheio"
          />
          <select
            value={novoRecheio.tipo}
            onChange={(e) =>
              setNovoRecheio({ ...novoRecheio, tipo: e.target.value })
            }
            className="select-recheio"
          >
            <option value="">Selecione tipo</option>
            <option value="tradicional">Tradicional</option>
            <option value="especial">Especial</option>
          </select>
          <button onClick={criarRecheio} className="btn-criar-recheio">
             ✅ Adicionar recheio
          </button>
        </section>

        {/* Editar preços */}
        <section className="secao-precos">
          <h3>Editar preços por tipo</h3>
          {["tradicional", "especial"].map((tipo) => (
            <div key={tipo}>
              <strong>{tipo.charAt(0).toUpperCase() + tipo.slice(1)}:</strong>{" "}
              {precoEditandoTipo === tipo ? (
                <>
                  <input
                    type="number"
                    step="0.01"
                    className="input-editar-preco"
                    value={precoPorTipo[tipo]}
                    onChange={(e) =>
                      setPrecoPorTipo({ ...precoPorTipo, [tipo]: e.target.value })
                    }
                  />
                  <button
                    onClick={() => salvarEdicaoPreco(tipo)}
                    className="btn-salvar-preco"
                  >
                    💾 Salvar
                  </button>
                  <button
                    onClick={cancelarEdicaoPreco}
                    className="btn-cancelar-preco"
                  >
                    ❌ Cancelar
                  </button>
                </>
              ) : (
                <>
                  R$ {parseFloat(precoPorTipo[tipo]).toFixed(2)}{" "}
                  <button
                    onClick={() => começarEdicaoPreco(tipo)}
                    className="btn-editar-preco"
                  >
                    ✏️ Editar
                  </button>
                </>
              )}
            </div>
          ))}
        </section>
      </div>

      {/* Lista */}
      <h3>Lista de recheios</h3>
      {recheios.length === 0 ? (
        <p className="nenhum-recheio-msg">Nenhum recheio cadastrado</p>
      ) : (
        <table className="tabela-recheios" border="1" cellPadding="8">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Tipo</th>
              <th>Preço (por tipo)</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {recheios.map((r) => (
              <tr key={r.recheio_id}>
                <td data-label="ID">{r.recheio_id}</td>
                <td data-label="Nome">
                  {editandoId === r.recheio_id ? (
                    <input
                      className="input-editar-nome"
                      value={recheioEditando.recheio}
                      onChange={(e) =>
                        setRecheioEditando({
                          ...recheioEditando,
                          recheio: e.target.value,
                        })
                      }
                    />
                  ) : (
                    r.nome_recheio
                  )}
                </td>
                <td data-label="Tipo">
                  {editandoId === r.recheio_id ? (
                    <select
                      className="select-editar-tipo"
                      value={recheioEditando.tipo}
                      onChange={(e) =>
                        setRecheioEditando({
                          ...recheioEditando,
                          tipo: e.target.value,
                        })
                      }
                    >
                      <option value="">Selecione tipo</option>
                      <option value="tradicional">Tradicional</option>
                      <option value="especial">Especial</option>
                    </select>
                  ) : (
                    r.tipo
                  )}
                </td>
                <td data-label="Preço">R$ {parseFloat(r.preco_por_kg).toFixed(2)}</td>
                <td data-label="Ações" className="acoes-recheio-cell">
                  {editandoId === r.recheio_id ? (
                    <>
                      <button
                        onClick={() => salvarEdicaoRecheio(r.recheio_id)}
                        className="btn-salvar"
                      >
                        💾 Salvar
                      </button>
                      <button onClick={cancelarEdicao} className="btn-cancelar">
                        ❌ Cancelar
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => começarEdicao(r)}
                        className="btn-editar"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => deletarRecheio(r.recheio_id)}
                        className="btn-deletar"
                      >
                        🗑️ Deletar
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}











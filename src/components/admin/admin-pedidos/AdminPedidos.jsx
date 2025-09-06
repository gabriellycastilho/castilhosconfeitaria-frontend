import React, { useEffect, useState } from "react";
import BotoesStatus from "../../botoes/botoes-status/BotoesStatus";
import BotaoVoltar from "../../botoes/botao-voltar/BotaoVoltar";
import FiltroStatusPedidos from "../../filtro-status-pedido/FiltroStatusPedidos";
import "./admin-pedidos.css"; 

// Componente principal que exibe a lista de pedidos administrativos
// Permite filtrar por status e atualizar o status dos pedidos
// Recebe pedidos da API e renderiza uma tabela com detalhes de cada pedido
// Inclui botões para alterar o status do pedido (pendente, a caminho, entregue)
// Utiliza componentes de filtro e botões de status para interação do usuário
// Exibe mensagens de carregamento e erro conforme necessário

export default function AdminPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);
  const [filtroStatus, setFiltroStatus] = useState("");
  
  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/pedidos${filtroStatus ? `?status=${filtroStatus}` : ""}`)

      .then((res) => res.json())
      .then((data) => {
        setPedidos(data);
        setLoading(false);
      })
      .catch(() => {
        setErro("Erro ao carregar pedidos");
        setLoading(false);
      });
  }, [filtroStatus]);

  async function atualizarStatus(id, novoStatus) {
    try {
      const resposta = await fetch(`${API_URL}/pedidos/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: novoStatus }),
      });

      if (resposta.ok) {
        const dadosAtualizados = await resposta.json();
        setPedidos((pedidosAntigos) =>
          pedidosAntigos.map((p) =>
            p.id === id ? { ...p, status: dadosAtualizados.status } : p
          )
        );
      } else {
        console.error("Erro ao atualizar status");
      }
    } catch (erro) {
      console.error("Erro ao atualizar status:", erro);
    }
  }

  if (loading) return <p className="loading-msg">Carregando pedidos...</p>;
  if (erro) return <p className="error-msg">{erro}</p>;

  return (
    <div className="admin-pedidos-container">
      <BotaoVoltar />
      <h2 className="admin-pedidos-title">Pedidos</h2>

      <div className="filtro-container">
        <FiltroStatusPedidos valorAtual={filtroStatus} onChange={setFiltroStatus} />
      </div>

      <table className="pedidos-table" border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Telefone</th>
            <th>Endereço</th>
            <th>Observações</th>
            <th>Total</th>
            <th>Status</th>
            <th>Itens</th>
            <th>Criado em</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id} className="pedido-row">
              <td data-label="ID">{pedido.id}</td>
              <td data-label="Cliente">{pedido.cliente_nome}</td>
              <td data-label="Telefone">{pedido.cliente_telefone}</td>
              <td data-label="Endereço">{pedido.endereco_entrega}</td>
              <td data-label="Observações">{pedido.observacoes}</td>
              <td data-label="Total">R$ {Number(pedido.total).toFixed(2)}</td>
              <td data-label="Status" className="status-cell">
                <BotoesStatus
                  statusAtual={pedido.status || "pendente"}
                  onChange={(novoStatus) => atualizarStatus(pedido.id, novoStatus)}
                />
              </td>
              <td data-label="Itens" className="itens-cell">
                {pedido.itens.map((item, i) => (
                  <div key={i} className="item-pedido">
                    {item.nome_produto} ({item.quantidade})
                  </div>
                ))}
              </td>
              <td data-label="Criado em">
                {new Date(pedido.criado_em).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}








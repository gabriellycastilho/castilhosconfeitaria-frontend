import "./filtro-status-pedido.css"; 

// Componente que exibe um seletor (dropdown) para filtrar os pedidos por status
// Permite ao usuário escolher entre diferentes status de pedidos
// Recebe o valor atual do status e uma função para atualizar o status selecionado
// Exibe opções como "Todos os pedidos", "Pendente", "A caminho" e "Entregue"
// O seletor é estilizado com classes CSS para melhor apresentação
// O componente é usado para filtrar a lista de pedidos exibidos na interface administrativa

export default function FiltroStatusPedidos({ valorAtual, onChange }) {
  return (
    <div className="filtro-status-container">
      <label htmlFor="filtro-status" className="filtro-status-label">
        Filtrar por status:
      </label>

      <select
        id="filtro-status"
        value={valorAtual}
        onChange={(e) => onChange(e.target.value)}
        className="filtro-status-select"
      >
        <option value="">Todos os pedidos</option>
        <option value="pendente">Pendente</option>
        <option value="a caminho">A caminho</option>
        <option value="entregue">Entregue</option>
      </select>
    </div>
  );
}



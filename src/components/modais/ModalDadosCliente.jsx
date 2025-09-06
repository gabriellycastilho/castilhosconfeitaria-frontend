import React, { useState } from "react";

export default function ModalDadosCliente({ onConfirmar, onCancelar }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const handleConfirmar = () => {
    if (!nome || !email || !telefone || !endereco) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    onConfirmar({
      cliente_nome: nome,
      cliente_email: email,
      cliente_telefone: telefone,
      endereco_entrega: endereco,
      observacoes,
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-conteudo">
        <h3>Dados para Finalizar o Pedido</h3>

        <label>Nome completo *</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <label>Email *</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Telefone *</label>
        <input
          type="tel"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />

        <label>Endereço de entrega *</label>
        <input
          type="text"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
          required
        />

        <label>Observações (opcional)</label>
        <input
          type="text"
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
        />

        <div className="modal-botoes">
          <button className="cancelar" onClick={onCancelar}>
            Cancelar
          </button>
          <button className="confirmar" onClick={handleConfirmar}>
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}

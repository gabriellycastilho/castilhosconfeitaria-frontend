import React, { useState } from "react";
import ModalConfirmarEntrega from "../../modais/ModalConfirmarEntrega";

export default function BotoesStatus({ statusAtual, onChange }) {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [statusTemp, setStatusTemp] = useState("");

  const opcoes = ["pendente", "a caminho", "entregue"];

  const handleClick = (status) => {
    if (statusAtual === "entregue") return; // já foi entregue, bloqueia

    if (status === "entregue") {
      setStatusTemp("entregue");
      setMostrarModal(true); // abre modal de confirmação
    } else {
      onChange(status); // muda direto pros outros status
    }
  };

  const confirmarEntrega = () => {
    onChange(statusTemp);
    setMostrarModal(false);
  };

  const cancelarEntrega = () => {
    setStatusTemp("");
    setMostrarModal(false);
  };

  return (
    <div style={{ display: "flex", gap: "4px" }}>
      {opcoes.map((status) => (
        <button
          key={status}
          onClick={() => handleClick(status)}
          style={{
            backgroundColor: statusAtual === status ? "#FFA5B4" : "#eee",
            border: "1px solid #ccc",
            padding: "4px 8px",
            cursor:
              statusAtual === "entregue" ? "not-allowed" : "pointer",
            opacity:
              statusAtual === "entregue" && status !== "entregue" ? 0.5 : 1,
          }}
          disabled={statusAtual === "entregue" && status !== "entregue"}
        >
          {status}
        </button>
      ))}

      <ModalConfirmarEntrega
        visivel={mostrarModal}
        onConfirmar={confirmarEntrega}
        onCancelar={cancelarEntrega}
      />
    </div>
  );
}




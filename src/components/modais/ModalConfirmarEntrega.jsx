import "./modal-estilo.css";

export default function ModalConfirmarEntrega({ visivel, onConfirmar, onCancelar }) {
  if (!visivel) return null; // só mostra se visivel for true

  return (
    <div className="modal-overlay">
      <div className="modal-conteudo">
        <h3>Confirmar entrega</h3>
        <p>Tem certeza que deseja marcar este pedido como <strong>entregue</strong>? Esta ação não poderá ser desfeita.</p>
        
        <div className="modal-botoes">
          <button className="cancelar" onClick={onCancelar}>Cancelar</button>
          <button className="confirmar" onClick={onConfirmar}>Confirmar</button>
        </div>
      </div>
    </div>
  );
}



import { useContext, useState } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import { FaShoppingCart } from "react-icons/fa";
import ModalDadosCliente from "../modais/ModalDadosCliente";
import "./carrinho-popup.css";

const CarrinhoPopup = () => {
  const {
    carrinho,
    removerDoCarrinho,
    aumentarQuantidade,
    diminuirQuantidade,
    limparCarrinho,
  } = useContext(CarrinhoContext);

  const [aberto, setAberto] = useState(false);
  const [finalizou, setFinalizou] = useState(false);
  const [modalAberto, setModalAberto] = useState(false);

  const togglePopup = () => {
    setAberto(!aberto);
  };

  const totalCarrinho = carrinho.reduce(
    (acc, item) => acc + Number(item.preco) * item.quantidade,
    0
  );

  const montarMensagemWhatsApp = () => {
    if (carrinho.length === 0) return "Olá, quero fazer um pedido.";

    let mensagem = "Olá, quero fazer um pedido:\n";
    carrinho.forEach((item, i) => {
      mensagem += `${i + 1}. ${item.nome}`;
      if (item.sabor) mensagem += ` (${item.sabor})`;
      if (item.tipo === "bolo") {
        mensagem += ` - Recheio: ${item.recheio}, Massa: ${item.massa}, Kilos: ${item.quantidade}`;
      } else {
        mensagem += ` - Quantidade: ${item.quantidade}`;
      }
      mensagem += `\n`;
    });
    mensagem += `Total: R$ ${totalCarrinho.toFixed(2)}`;
    return encodeURIComponent(mensagem);
  };

  const numeroWhatsApp = "5511976141427";

  const finalizarPedido = async (dadosCliente) => {
    if (carrinho.length === 0) return;

   const pedido = {
  cliente_nome: dadosCliente.cliente_nome,
  cliente_email: dadosCliente.cliente_email,
  cliente_telefone: dadosCliente.cliente_telefone,
  endereco_entrega: dadosCliente.endereco_entrega,
  observacoes: dadosCliente.observacoes,
  total: totalCarrinho,
  itens: carrinho.map((item) => ({
    id: item.id,
    nome: item.nome,
    sabor: item.sabor || null,
    quantidade: item.quantidade,
    preco: item.preco,
  })),
};

    try {
      const response = await fetch("http://localhost:5001/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido),
      });

      if (!response.ok) throw new Error("Erro ao salvar pedido.");

      window.open(
        `https://wa.me/${numeroWhatsApp}?text=${montarMensagemWhatsApp()}`,
        "_blank"
      );

      setFinalizou(true);
      limparCarrinho();
      setModalAberto(false);
    } catch (error) {
      console.error("Erro ao finalizar pedido:", error);
      alert("Erro ao finalizar pedido. Tente novamente.");
    }
  };

  const novoPedido = () => {
    setFinalizou(false);
  };

  return (
    <>
      <div className="icone-carrinho" onClick={togglePopup}>
        <FaShoppingCart size={28} />
        {carrinho.length > 0 && <span className="quantidade">{carrinho.length}</span>}
      </div>

      {aberto && (
        <div className="popup-carrinho">
          <h3>Meu Pedido</h3>

          {finalizou ? (
            <div className="mensagem-finalizacao">
              <p>🎉 Obrigada por comprar com a Castilhos!</p>
              <p>Finalize seu pedido com um de nossos atendentes no WhatsApp.</p>
              <button className="botao-novo-pedido" onClick={novoPedido}>
                Fazer um novo pedido
              </button>
            </div>
          ) : (
            <>
              {carrinho.length === 0 ? (
                <p style={{ textAlign: "center", color: "#555" }}>
                  Seu carrinho está vazio
                </p>
              ) : (
                <ul>
                  {carrinho.map((item, index) => {
                    const isBolo = item.tipo === "bolo";
                    const precoTotal = (
                      Number(item.preco) * item.quantidade
                    ).toFixed(2);

                    return (
                      <li key={index} className="item-carrinho">
                        <div>
                          <strong>{item.nome}</strong>{" "}
                          {item.sabor && <span>({item.sabor})</span>}
                          {isBolo && (
                            <>
                              <div>Recheio: {item.recheio}</div>
                              <div>Massa: {item.massa}</div>
                              <div>Kilos: {item.quantidade}</div>
                            </>
                          )}
                          <div>R$ {precoTotal}</div>
                        </div>

                        {!isBolo && (
                          <div className="quantidade-container">
                            <button onClick={() => diminuirQuantidade(item.id, item.sabor)}>–</button>
                            <span>{item.quantidade}</span>
                            <button onClick={() => aumentarQuantidade(item.id, item.sabor)}>+</button>
                          </div>
                        )}

                        <button
                          className="botao-remover"
                          onClick={() => removerDoCarrinho(item.id, item.sabor)}
                        >
                          Remover
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              {carrinho.length > 0 && (
                <h4>Total: R$ {totalCarrinho.toFixed(2)}</h4>
              )}

              <div className="botoes-rodape">
                <button
                  className="botao-whatsapp"
                  onClick={() => setModalAberto(true)}
                >
                  Finalize seu pedido
                </button>
                <button onClick={togglePopup} className="botao-fechar">
                  Fechar
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Modal para dados do cliente */}
      {modalAberto && (
        <ModalDadosCliente
          onCancelar={() => setModalAberto(false)}
          onConfirmar={finalizarPedido}
        />
      )}
    </>
  );
};

export default CarrinhoPopup;











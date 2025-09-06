import "./cestas.css";
import { motion } from "framer-motion";
import { useState, useContext, useEffect } from "react"; 
import { CarrinhoContext } from "../../context/CarrinhoContext"; 
import ModalPedido from "../modais/ModalSaborQuantidade";
import GaleriaImagens from "../galeria-bolos-cestas/GaleriaImagens";

// Componente para exibir cestas de presente
// Puxa dados do backend
// Abre modal para adicionar ao carrinho

const Cestas = () => {
  const [showModal, setShowModal] = useState(false); 
  const { adicionarAoCarrinho } = useContext(CarrinhoContext); 
  const [cestas, setCestas] = useState([]);
  const [cestaSelecionada, setCestaSelecionada] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/cestas`)
      .then(res => res.json())
      .then(data => setCestas(data))
      .catch(err => {
        console.error("Erro ao carregar cestas:", err);
        setCestas([]);
      });
  }, []);

  const abrirModalVazio = () => {
    setCestaSelecionada({
      tipo: "cesta", // sem selecionar nenhuma cesta específica
    });
    setShowModal(true);
  };

  return (
    <div className="cestas-container">
      <div className="cestas-header">
        <motion.h1
          className="cestas-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Cestas Especiais
        </motion.h1>
        <div className="cestas-subtitle">
          Este produto é feito sob encomenda
        </div>
      </div>

      <div className="cestas-content">
        <section className="cestas-grid">
          <div className="cestas-info">
            {cestas.length === 0 && <p>Carregando cestas...</p>}

            {cestas.map((cesta) => (
              <div className="cestas-card" key={cesta.id}>
                <h2>🎁 {cesta.nome}</h2>
                {cesta.descricao && <p className="cesta-descricao">{cesta.descricao}</p>}
                <p className="cesta-preco">R$ {parseFloat(cesta.preco).toFixed(2)}</p>
              </div>
            ))}

            <div className="cestas-card aviso">
              <h2>📌 Condições</h2>
              <p>✔ Pedido mínimo de 2 dias antes</p>
              <p>✔ Personalizamos conforme seu pedido</p>
              <p>✔ Entrega grátis em Mauá</p>
            </div>

            {/* BOTÃO ÚNICO - abre modal sem seleção */}
            <button
              className="cestas-botao"
              onClick={abrirModalVazio}
            >
              Adicionar ao pedido
            </button>
          </div>

          {/* GALERIA */}
          <GaleriaImagens imagesApiUrl="http://localhost:5001/galeria/cestas" />
        </section>
      </div>

      {/* MODAL */}
      {showModal && cestaSelecionada && (
        <ModalPedido
          produto={cestaSelecionada}
          onCancel={() => setShowModal(false)}
          onConfirm={(pedido) => {
            adicionarAoCarrinho(pedido);
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
};

export default Cestas;






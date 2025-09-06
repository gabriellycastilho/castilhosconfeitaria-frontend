import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import ModalPedido from "../modais/ModalSaborQuantidade";
import produtosBolos from "../../data/produtosBolos";
import GaleriaImagens from "../galeria-bolos-cestas/GaleriaImagens";
import "./bolos.css";

const Bolos = () => {
  const { adicionarAoCarrinho } = useContext(CarrinhoContext);
  const [showModal, setShowModal] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  const [recheios, setRecheios] = useState({ tradicionais: [], especiais: [] });
  const [precosPorTipo, setPrecosPorTipo] = useState({ tradicional: 0, especial: 0 });

  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    // Puxar recheios do backend
    fetch(`${API_URL}/recheios-bolo`)
      .then((res) => res.json())
      .then((data) => {
        const tradicionais = data
          .filter((r) => r.tipo === "tradicional")
          .map((r) => r.recheio);
        const especiais = data
          .filter((r) => r.tipo === "especial")
          .map((r) => r.recheio);

        setRecheios({ tradicionais, especiais });
      })
      .catch((err) => {
        console.error("Erro ao carregar recheios:", err);
        setRecheios(produtosBolos.recheios);
      });

    // Puxar preços por tipo do backend
    fetch(`${API_URL}/recheios/com-preco`)
      .then((res) => res.json())
      .then((data) => {
        const precoTradicional = data.find(r => r.tipo === "tradicional")?.preco_por_kg || 0;
        const precoEspecial = data.find(r => r.tipo === "especial")?.preco_por_kg || 0;

        setPrecosPorTipo({
          tradicional: precoTradicional,
          especial: precoEspecial,
        });
      })
      .catch(() => {
        setPrecosPorTipo({ tradicional: 80, especial: 90 });
      });
  }, []);

  return (
    <div className="bolos-container">
      {/* HEADER */}
      <div className="bolos-header">
        <motion.h1
          className="bolos-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Bolos Confeitados
        </motion.h1>
        <div className="bolos-subtitle">Este produto é feito sob encomenda</div>
      </div>

      {/* CONTEÚDO */}
      <div className="bolos-content">
        <section className="bolos-grid">
          {/* LADO ESQUERDO */}
          <div className="bolos-info">
            <div className="bolos-card">
              <h2>🎂 Valores</h2>
             <p>
          <strong>R$ {Number(precosPorTipo.tradicional)?.toFixed(2) || "0.00"}</strong> para recheios{" "}
          <span className="tag tradicional">tradicional</span>
           </p>
            <p>
            <strong>R$ {Number(precosPorTipo.especial)?.toFixed(2) || "0.00"}</strong> para recheios{" "}
             <span className="tag especial">especial</span>
             </p>

            </div>

            <div className="bolos-card">
              <h2>🍫 Recheios</h2>
              <div className="recheios-box">
                <div>
                  <h3>Tradicionais</h3>
                  <ul>
                    {recheios.tradicionais.length > 0 ? (
                      recheios.tradicionais.map((item, i) => <li key={i}>{item}</li>)
                    ) : (
                      <li>Carregando...</li>
                    )}
                  </ul>
                </div>
                <div>
                  <h3>Especiais</h3>
                  <ul>
                    {recheios.especiais.length > 0 ? (
                      recheios.especiais.map((item, i) => <li key={i}>{item}</li>)
                    ) : (
                      <li>Carregando...</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            <div className="bolos-card">
              <h2>🍰 Massas</h2>
              <ul>
                {produtosBolos.massas.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bolos-card aviso">
              <h2>📌 Condições</h2>
              {produtosBolos.condicoes.map((texto, i) => (
                <p key={i}>{texto}</p>
              ))}
            </div>

            {/* BOTÃO ABRE O MODAL */}
            <button
              onClick={() => {
                const recheiosFormatados = [
                  ...recheios.tradicionais.map((nome) => ({ nome, tipo: "tradicional" })),
                  ...recheios.especiais.map((nome) => ({ nome, tipo: "especial" })),
                ];

                setShowModal(true);
                setProdutoSelecionado({
                  nome: "Bolo Confeitado",
                  tipo: "bolo",
                  preco: null,
                  opcoes: {
                    recheios: recheiosFormatados,
                    massas: produtosBolos.massas,
                  },
                });
              }}
              className="bolos-botao"
            >
              Adicionar ao pedido
            </button>

            {/* MODAL */}
            {showModal && produtoSelecionado && (
              <ModalPedido
                produto={produtoSelecionado}
                onCancel={() => setShowModal(false)}
                onConfirm={(pedido) => {
                  adicionarAoCarrinho(pedido);
                  setShowModal(false);
                }}
              />
            )}
          </div>

          {/* GALERIA */}
          <GaleriaImagens imagesApiUrl="http://localhost:5001/galeria/bolos"  />
        </section>
      </div>
    </div>
  );
};

export default Bolos;





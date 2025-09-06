import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../product-card/ProductCard";
import ModalPedido from "../modais/ModalSaborQuantidade";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import { motion } from "framer-motion";
import "./lista-produtos.css";

// Componente unificado para exibir produtos de diferentes categorias
// Dinâmica das páginas (doces, salgados, promocoes, todos) acontece aqui

export default function ListaProdutos({ categoriaProp, tituloCustom, limite, mostrarHeader = true }) {
  // categoriaProp vem do App.js (<ListaProdutos categoriaProp="doces" />)
  // categoriaURL pegaria da URL caso estivesse usando parâmetros de rota
  const { categoria: categoriaURL } = useParams();
  const categoria = categoriaProp || categoriaURL;

  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { adicionarAoCarrinho } = useContext(CarrinhoContext);
  const [modalAberto, setModalAberto] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL;

  // Definição de imagens de header por categoria
  const imagensHeader = {
    doces: "/assets/images/docesbackground.png",
    salgados: "/assets/images/salgadosbackground.png",
    promocoes: "/assets/images/promocaobackground.png",
    todos: "/assets/images/todosprodutosbackground.png",
  };
  // Imagem padrão caso a categoria não tenha uma específica
  const imagemHeader = imagensHeader[categoria] || "/imagens/header-padrao.jpg";

  // Carrega produtos do backend
  // Aqui acontece o filtro por categoria, exceto "todos", que mostra todos os produtos
  useEffect(() => {
    async function carregarProdutos() {
      try {
        const res = await fetch(`${API_URL}/produtos`);
        if (!res.ok) throw new Error("Erro ao buscar produtos");
        const data = await res.json();

        const filtrados = categoria && categoria !== "todos"
            ? data.filter((p) => p.categoria === categoria)
            : data;

        setProdutos(filtrados);
      } catch (err) {
        setError("Erro ao carregar produtos");
      } finally {
        setLoading(false);
      }
    }

    carregarProdutos();
  }, [categoria]);

  // Render de loading
  if (loading) {
    return (
      <section id="produtos">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Carregando {tituloCustom || categoria || "produtos"}...
        </motion.h2>
      </section>
    );
  }

  // Render de erro ou quando não há produtos
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!produtos.length) return <p>Nenhum produto encontrado.</p>;

  // Funções do modal de pedido
  function abrirModal(produto) {
    setProdutoSelecionado(produto);
    setModalAberto(true);
  }
  function confirmarPedido(produtoComDetalhes) {
    adicionarAoCarrinho(produtoComDetalhes);
    setModalAberto(false);
    setProdutoSelecionado(null);
  }
  function cancelarPedido() {
    setModalAberto(false);
    setProdutoSelecionado(null);
  }

  const produtosParaMostrar = limite ? produtos.slice(0, limite) : produtos;

  return (
    <div className="pagina-categoria">
      {/* Header dinâmico com título e imagem baseado na categoria */}
      {mostrarHeader && categoria && (
        <div
          className="header-categoria"
          style={{ backgroundImage: `url(${imagemHeader})` }}
        >
          <div className="overlay">
            <h1>
              {/* Título da página gerado dinamicamente */}
              {tituloCustom || (categoria.charAt(0).toUpperCase() + categoria.slice(1))}
            </h1>
          </div>
        </div>
      )}

      {/* Grid de produtos */}
      <div className="produtos-grid">
        {produtosParaMostrar.map((p) => (
          <ProductCard key={p.id} produto={p} onAdicionar={() => abrirModal(p)} />
        ))}
      </div>

      {/* Modal de pedido */}
      {modalAberto && produtoSelecionado && (
        <ModalPedido
          produto={produtoSelecionado}
          onConfirm={confirmarPedido}
          onCancel={cancelarPedido}
        />
      )}
    </div>
  );
}



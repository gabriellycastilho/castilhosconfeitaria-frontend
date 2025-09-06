import "./product-card.css";
import { motion } from "framer-motion";

// Componente ProductCard
// Exibe informações do produto: nome, imagem, sabores e preço
// Permite adicionar o produto ao pedido se a função onAdicionar for passada
// Usa animações suaves com Framer Motion

export default function ProductCard({ produto, onAdicionar }) {
 
  const API_URL = process.env.REACT_APP_API_URL;

  const imagemPath = `${API_URL}/uploads/${produto.imagem}`;

  let saboresFormatados = [];
  if (produto.sabores) {
    if (typeof produto.sabores === 'string') {
      try {
        // Tenta converter a string JSON em um array
        saboresFormatados = JSON.parse(produto.sabores);
      } catch (e) {
        // Se falhar (não é JSON válido), tenta separar por vírgulas
        saboresFormatados = produto.sabores.split(',').map(s => s.trim()).filter(s => s);
      }
    } else if (Array.isArray(produto.sabores)) {
      // Se o dado já for um array, usa-o diretamente
      saboresFormatados = produto.sabores;
    }
  }

  return (
    <motion.div
      className="product-card-motion"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }} // Anima só na primeira vez que aparecer na tela
    >
      <div className="product-card">
        {/* Nome do produto */}
        <h3 className="product-card-nome">{produto.nome}</h3>

        {/* Imagem do produto */}
        {/* Renderiza a imagem apenas se houver um nome de arquivo */}
        {produto.imagem && (
          <img
            src={imagemPath}
            alt={produto.nome}
            className="product-card-img"
          />
        )}
<h1>Sabores:</h1>
        {/* Lista de sabores (se existir e tiver itens) */}
        {saboresFormatados && saboresFormatados.length > 0 && (
          <ul className="product-card-sabores">
            {saboresFormatados.map((sabor, i) => (
              <li key={i}>{sabor}</li>
            ))}
          </ul>
        )}

        {/* Se for cesta, mostra itens dos detalhes */}
        {produto.categoria === "cestas" && produto.detalhes?.itens && (
          <ul className="product-card-itens">
            {produto.detalhes.itens.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {/* Rodapé com preço e botão */}
        <div className="product-card-footer">
          <p className="product-card-preco">
            {produto.preco !== undefined && produto.preco !== null
              ? `R$ ${Number(produto.preco).toFixed(2)}`
              : "Sob consulta"}
          </p>

          {onAdicionar && (
            <button
              className="product-card-botao"
              onClick={() =>
                onAdicionar({
                  id: produto.id,
                  nome: produto.nome,
                  imagem: imagemPath,
                  preco: Number(produto.preco) || 0,
                  categoria: produto.categoria,
                  quantidade: 1,
                })
              }
            >
              Adicionar ao pedido
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}








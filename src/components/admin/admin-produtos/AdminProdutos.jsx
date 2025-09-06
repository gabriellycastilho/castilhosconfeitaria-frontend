import { useEffect, useState } from "react";
import BotaoVoltar from "../../botoes/botao-voltar/BotaoVoltar";
import "./admin-produtos.css";

// Componente para gerenciar produtos (doces, salgados, promoções) no painel administrativo
// Permite criar, editar e deletar produtos
// Utiliza fetch para interagir com a API backend
// Inclui formulários para adicionar e editar produtos
// Exibe uma tabela com os produtos existentes e ações para cada um

export default function AdminProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [imagem, setImagem] = useState(null); // imagem nova para criação
  const [editandoImagem, setEditandoImagem] = useState(null); // imagem nova para edição

  const API_URL = process.env.REACT_APP_API_URL;

  const [novoProduto, setNovoProduto] = useState({
    nome: "",
    sabores: "",
    preco: "",
    categoria: "",
  });

  const [editandoId, setEditandoId] = useState(null);
  const [produtoEditando, setProdutoEditando] = useState({
    nome: "",
    sabores: "",
    preco: "",
    categoria: "",
  });

  const token = localStorage.getItem("token");

  const fetchProdutos = async () => {
    try {
      const res = await fetch(`${API_URL}/produtos`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Erro ao buscar produtos");
      const data = await res.json();
      setProdutos(data);
    } catch (error) {
      console.error(error);
      alert("Erro ao carregar produtos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProdutos();
  }, []);

  const deletarProduto = async (id) => {
    if (!window.confirm("Tem certeza que quer deletar este produto?")) return;

    try {
      const res = await fetch(`${API_URL}/produtos/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Erro ao deletar produto");
      alert("Produto deletado com sucesso!");
      fetchProdutos();
    } catch (error) {
      console.error(error);
      alert("Erro ao deletar produto");
    }
  };

  const criarProduto = async (e) => {
    e.preventDefault();

    if (!novoProduto.nome || !novoProduto.preco || !novoProduto.categoria) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("nome", novoProduto.nome);
      formData.append("preco", parseFloat(novoProduto.preco));
      formData.append("categoria", novoProduto.categoria);

      novoProduto.sabores
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s)
        .forEach((sabor) => formData.append("sabores", sabor));

      if (imagem) formData.append("imagem", imagem);

      const res = await fetch(`${API_URL}/produtos`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) throw new Error("Erro ao criar produto");

      alert("Produto criado com sucesso!");
      setNovoProduto({ nome: "", sabores: "", preco: "", categoria: "" });
      setImagem(null);
      fetchProdutos();
    } catch (error) {
      console.error(error);
      alert("Erro ao criar produto");
    }
  };

  const começarEdicao = (produto) => {
    setEditandoId(produto.id);
    setProdutoEditando({
      nome: produto.nome,
      sabores: produto.sabores,
      preco: produto.preco,
      categoria: produto.categoria,
    });
    setEditandoImagem(null); // reset imagem de edição
  };

  const cancelarEdicao = () => {
    setEditandoId(null);
    setProdutoEditando({
      nome: "",
      sabores: "",
      preco: "",
      categoria: "",
    });
    setEditandoImagem(null);
  };

  const salvarEdicao = async (id) => {
    if (!produtoEditando.nome || !produtoEditando.preco || !produtoEditando.categoria) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    try {
      // Se tiver nova imagem, usar FormData
      if (editandoImagem) {
        const formData = new FormData();
        formData.append("nome", produtoEditando.nome);
        formData.append("preco", parseFloat(produtoEditando.preco));
        formData.append("categoria", produtoEditando.categoria);

        const saboresArray =
          typeof produtoEditando.sabores === "string"
            ? produtoEditando.sabores
                .split(",")
                .map((s) => s.trim())
                .filter((s) => s !== "")
            : produtoEditando.sabores;
        saboresArray.forEach((sabor) => formData.append("sabores", sabor));

        formData.append("imagem", editandoImagem);

        const res = await fetch(`${API_URL}/produtos/${id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });

        if (!res.ok) throw new Error("Erro ao atualizar produto");
      } else {
        // Caso não tenha nova imagem, enviar JSON normal
        const res = await fetch(`${API_URL}/produtos/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            nome: produtoEditando.nome,
            sabores:
              typeof produtoEditando.sabores === "string"
                ? produtoEditando.sabores
                    .split(",")
                    .map((s) => s.trim())
                    .filter((s) => s !== "")
                : produtoEditando.sabores,
            preco: parseFloat(produtoEditando.preco),
            categoria: produtoEditando.categoria,
          }),
        });
        if (!res.ok) throw new Error("Erro ao atualizar produto");
      }

      alert("Produto atualizado com sucesso!");
      cancelarEdicao();
      fetchProdutos();
    } catch (error) {
      console.error(error);
      alert("Erro ao atualizar produto");
    }
  };

  if (loading) return <p className="loading-msg">Carregando produtos...</p>;

  return (
    <div className="admin-produtos-container">
      <BotaoVoltar />
      <h2 className="admin-produtos-title">Gerenciar Doces, Salgados e Promoções</h2>

      <div className="admin-secoes-lado-a-lado">
        {/* Adicionar Produto */}
        <div className="form-adicionar-produto">
          <h3>➕ Adicionar Produto</h3>
          <form onSubmit={criarProduto} className="form-produto">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImagem(e.target.files[0])}
              className="input-produto"
            />
            <input
              type="text"
              placeholder="Nome do produto"
              value={novoProduto.nome}
              onChange={(e) =>
                setNovoProduto({ ...novoProduto, nome: e.target.value })
              }
              className="input-produto"
            />
            <textarea
              placeholder="Sabores (separados por vírgula)"
              value={novoProduto.sabores}
              onChange={(e) =>
                setNovoProduto({ ...novoProduto, sabores: e.target.value })
              }
              className="textarea-produto"
            />
            <input
              type="number"
              placeholder="Preço"
              value={novoProduto.preco}
              onChange={(e) =>
                setNovoProduto({ ...novoProduto, preco: e.target.value })
              }
              className="input-produto"
            />
            <input
              type="text"
              placeholder="Categoria (doces, salgados, promoções...)"
              value={novoProduto.categoria}
              onChange={(e) =>
                setNovoProduto({ ...novoProduto, categoria: e.target.value })
              }
              className="input-produto"
            />
            <button type="submit" className="btn-criar-produto">
              ✅ Criar Produto
            </button>
          </form>
        </div>
      </div>

      <h3 className="lista-produtos-title">Lista de Produtos</h3>
      {produtos.length === 0 ? (
        <p className="nenhum-produto-msg">Nenhum produto cadastrado.</p>
      ) : (
        <table className="produtos-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Imagem</th>
              <th>Nome</th>
              <th>Sabores/Descrição</th>
              <th>Preço</th>
              <th>Categoria</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((p) => (
              <tr key={p.id} className="produto-row">
                <td data-label="ID">{p.id}</td>
                <td data-label="Imagem">
                  {editandoId === p.id ? (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setEditandoImagem(e.target.files[0])}
                      className="input-produto-editar"
                    />
                  ) : p.imagem ? (
                    <img src={p.imagem} alt={p.nome} style={{ width: "60px" }} />
                  ) : (
                    "-"
                  )}
                </td>
                <td data-label="Nome">
                  {editandoId === p.id ? (
                    <input
                      type="text"
                      value={produtoEditando.nome}
                      onChange={(e) =>
                        setProdutoEditando({ ...produtoEditando, nome: e.target.value })
                      }
                      className="input-produto-editar"
                    />
                  ) : (
                    p.nome
                  )}
                </td>
                <td data-label="Sabores/Descrição">
                  {editandoId === p.id ? (
                    <input
                      type="text"
                      value={produtoEditando.sabores}
                      onChange={(e) =>
                        setProdutoEditando({ ...produtoEditando, sabores: e.target.value })
                      }
                      className="input-produto-editar"
                    />
                  ) : Array.isArray(p.sabores) ? (
                    p.sabores.join(", ")
                  ) : (
                    p.sabores
                  )}
                </td>
                <td data-label="Preço">
                  {editandoId === p.id ? (
                    <input
                      type="number"
                      value={produtoEditando.preco}
                      onChange={(e) =>
                        setProdutoEditando({ ...produtoEditando, preco: e.target.value })
                      }
                      className="input-produto-editar"
                    />
                  ) : (
                    `R$ ${p.preco}`
                  )}
                </td>
                <td data-label="Categoria">
                  {editandoId === p.id ? (
                    <input
                      type="text"
                      value={produtoEditando.categoria}
                      onChange={(e) =>
                        setProdutoEditando({ ...produtoEditando, categoria: e.target.value })
                      }
                      className="input-produto-editar"
                    />
                  ) : (
                    p.categoria
                  )}
                </td>
                <td data-label="Ações" className="acoes-produto-cell">
                  {editandoId === p.id ? (
                    <>
                      <button onClick={() => salvarEdicao(p.id)} className="btn-salvar">
                        💾 Salvar
                      </button>
                      <button onClick={cancelarEdicao} className="btn-cancelar">
                        ❌ Cancelar
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => começarEdicao(p)} className="btn-editar">
                        ✏️ Editar
                      </button>
                      <button onClick={() => deletarProduto(p.id)} className="btn-deletar">
                        🗑️ Deletar
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}






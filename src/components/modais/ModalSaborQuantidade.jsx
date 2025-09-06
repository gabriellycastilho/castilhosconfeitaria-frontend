import { useState, useEffect } from "react";
import "./modal-estilo.css";

const ModalPedido = ({ produto, onConfirm, onCancel }) => {
  
  const [quantidade, setQuantidade] = useState(1);

  const tipoOriginal = produto.tipo || produto.categoria || "doce";
  const tipo = tipoOriginal.replace(/s$/, "");

  const [saborSelecionado, setSaborSelecionado] = useState("");
  const [massa, setMassa] = useState("");
  const [recheio, setRecheio] = useState("");
  const [tipoCesta, setTipoCesta] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [precoFinal, setPrecoFinal] = useState(0);

  // Massas fixas para bolo
  const massas = ["Branca", "Chocolate 33% cacau"];

  // Tipos de cesta fixas
  const tiposCesta = [
    "Cesta Datas Especiais",
    "Cesta Aniversários",
    "Cesta Café da Manhã",
    "Cesta Dia dos Namorados",
    "Cesta Dia das Mães",
    "Personalizada"
  ];

  // Recheios do produto, se for bolo
  const recheios = Array.isArray(produto.opcoes?.recheios) ? produto.opcoes.recheios : [];


  // Separar recheios por tipo para bolo
  const recheiosTradicionais = recheios
    .filter((r) => r.tipo === "tradicional")
    .map((r) => r.nome);

  const recheiosEspeciais = recheios
    .filter((r) => r.tipo === "especial")
    .map((r) => r.nome);

  // Calcular preço do bolo conforme recheio e quantidade
  const calcularPrecoBolo = () => {
    if (tipo !== "bolo" || quantidade < 1) return 0;
    const precoPorKilo = recheiosEspeciais.includes(recheio) ? 90 : 80;
    return precoPorKilo * quantidade;
  };

  useEffect(() => {
    if (tipo === "bolo") {
      setPrecoFinal(calcularPrecoBolo());
    }
  }, [recheio, quantidade]);

  const confirmar = () => {
    if (quantidade < 1) return alert("Quantidade inválida!");

    if (tipo === "doce" || tipo === "salgado") {
      if (!saborSelecionado) return alert("Selecione um sabor!");
      return onConfirm({ ...produto, sabor: saborSelecionado, quantidade });
    }

    if (tipo === "bolo") {
      if (!massa || !recheio) return alert("Escolha massa e recheio!");
      const isEspecial = recheiosEspeciais.includes(recheio);
      const precoPorKilo = isEspecial ? 90 : 80;

      return onConfirm({
        ...produto,
        massa,
        recheio,
        quantidade,
        preco: precoPorKilo,
      });
    }

    if (tipo === "cesta") {
      if (!tipoCesta) return alert("Escolha o tipo de cesta!");
      return onConfirm({
        ...produto,
        tipoCesta,
        mensagem: tipoCesta === "Personalizada" ? mensagem : "",
        quantidade,
      });
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-conteudo">
        <h3>{produto.nome}</h3>

        {/* Doces/Salgados */}
        {(tipo === "doce" || tipo === "salgado") && (
          <>
            <label>Sabor:</label>
            <select
              value={saborSelecionado}
              onChange={(e) => setSaborSelecionado(e.target.value)}
            >
              <option value="">Selecione um sabor</option>
              {produto.sabores?.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </>
        )}

        {/* Bolos */}
        {tipo === "bolo" && (
          <>
            <label>Recheio:</label>
            <select value={recheio} onChange={(e) => setRecheio(e.target.value)}>
              <option value="">Selecione o recheio</option>
              <optgroup label="Tradicionais">
                {recheiosTradicionais.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Especiais">
                {recheiosEspeciais.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </optgroup>
            </select>

            <label>Massa:</label>
            <select value={massa} onChange={(e) => setMassa(e.target.value)}>
              <option value="">Selecione a massa</option>
              {massas.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <label>Kilos:</label>
            <input
              type="number"
              min="1"
              step="0.1"
              value={quantidade}
              onChange={(e) =>
                setQuantidade(parseFloat(e.target.value) || 1)
              }
            />

            {precoFinal > 0 && (
              <p>
                <strong>Preço total: </strong>R$ {precoFinal.toFixed(2)}
              </p>
            )}
          </>
        )}

        {/* Cestas */}
        {tipo === "cesta" && (
          <>
            <label>Tipo de Cesta:</label>
            <select
              value={tipoCesta}
              onChange={(e) => setTipoCesta(e.target.value)}
            >
              <option value="">Selecione a cesta</option>
              {tiposCesta.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {tipoCesta === "Personalizada" && (
              <>
                <label>Mensagem para nossa equipe:</label>
                <textarea
                  rows={3}
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  placeholder="Descreva preferências, itens desejados etc."
                />
                <small style={{ color: "#888" }}>
                  Entraremos em contato para definir os detalhes da cesta
                </small>
              </>
            )}
          </>
        )}

        {/* Quantidade padrão para doces, salgados e cestas */}
        {(tipo === "doce" || tipo === "salgado" || tipo === "cesta") && (
          <>
            <label>Quantidade:</label>
            <input
              type="number"
              min="1"
              value={quantidade}
              onChange={(e) =>
                setQuantidade(parseInt(e.target.value) || 1)
              }
            />
          </>
        )}

        <div className="modal-botoes">
          <button className="confirmar" onClick={confirmar}>
            Confirmar
          </button>
          <button className="cancelar" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalPedido;






import { useNavigate } from "react-router-dom";
import "./botao-voltar.css";

export default function BotaoVoltar({ destino = "/admin" }) {
  const navigate = useNavigate();

  return (
    <button className="botao-voltar" onClick={() => navigate(destino)}>
      ← Voltar
    </button>
  );
}

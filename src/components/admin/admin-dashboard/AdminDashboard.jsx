import { Link } from "react-router-dom";
import "./admin-dashboard.css";

export default function AdminDashboard() {
  const sair = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin/login";
  };

  return (
    <div className="admin-dashboard">
      <h1 className="admin-dashboard__titulo">Painel do Admin</h1>
      <p className="admin-dashboard__subtitulo">
        Bem-vindo! Escolha uma opção abaixo:
      </p>

      {/* Box 1 - Produtos */}
      <div className="admin-dashboard__box">
        <h2>Gerenciamento de Produtos</h2>
        <div className="admin-dashboard__links">
          <Link to="/admin/produtos" className="admin-dashboard__link">
            Gerenciar doces, salgados e promoções
          </Link>
          <Link to="/admin/recheios-bolo" className="admin-dashboard__link">
            Gerenciar bolos confeitados
          </Link>
          <Link to="/admin/cestas" className="admin-dashboard__link">
            Gerenciar cestas de presente
          </Link>
        </div>
      </div>

      {/* Box 2 - Pedidos */}
      <div className="admin-dashboard__box">
        <h2>Gerenciamento de Pedidos</h2>
        <div className="admin-dashboard__links">
          <Link to="/admin/pedidos" className="admin-dashboard__link">
            Gerenciar pedidos
          </Link>
        </div>
      </div>

      {/* Box 3 - Outros */}
      <div className="admin-dashboard__box">
        <h2>Outros Gerenciamentos</h2>
        <div className="admin-dashboard__links">
          <Link to="/admin/depoimentos" className="admin-dashboard__link">
            Gerenciar depoimentos de clientes
          </Link>
          <Link to="/admin/galeria" className="admin-dashboard__link">
            Gerenciar galeria de imagens (bolos e cestas)
          </Link>
        </div>
      </div>

      <button className="admin-dashboard__botao-sair" onClick={sair}>
        Sair
      </button>
    </div>
  );
}



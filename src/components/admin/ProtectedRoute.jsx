import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  // Se não tiver token → manda para login
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  // Se tiver token → renderiza normalmente
  return children;
}
// O código acima define um componente de rota protegida que verifica se o usuário está autenticado (se possui um token). Se não estiver autenticado, redireciona para a página de login do admin. Se estiver autenticado, renderiza os componentes filhos normalmente.
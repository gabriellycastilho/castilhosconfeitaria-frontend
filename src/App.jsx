import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Componentes Comuns da UI
import Topnav from "./components/topnav/topnav";
import Mainav from "./components/mainav/mainav";
import Footer from "./components/footer/footer";
import CarrinhoPopup from "./components/carrinho-popup/CarrinhoPopup";

// Páginas do Site Principal
import Home from "../src/components/home/home";
import Cestas from "../src/components/cestas/cestas";
import Bolos from "./components/bolos/bolos";
import Entregas from "./components/entregas/Entregas";
import FaleConosco from "./components/fale-conosco/FaleConosco";

// Componente único para exibir produtos
import ListaProdutos from "./components/lista-produtos/ListaProdutos";

// Contextos
import { CarrinhoProvider } from "./context/CarrinhoContext";

// Componentes e Páginas da Área Administrativa
import AdminLogin from "./components/admin/admin-login/AdminLogin";
import AdminDashboard from "./components/admin/admin-dashboard/AdminDashboard";
import AdminProdutos from "./components/admin/admin-produtos/AdminProdutos";
import AdminPedidos from "./components/admin/admin-pedidos/AdminPedidos";
import AdminRecheiosBolo from "./components/admin/admin-bolo-confeitado/admin-recheios-bolo/AdminRecheiosBolo";
import AdminDepoimentos from "./components/admin/admin-depoimentos/AdminDepoimentos";
import AdminGaleria from "./components/admin/admin-galeria/AdminGaleria";
import AdminCestas from "./components/admin/admin-cestas-presente/AdminCestas";
import ProtectedRoute from "./components/admin/ProtectedRoute";

function App() {
  return (
    <Router>
      <ToastContainer position="top-center" autoClose={2000} />
      <CarrinhoProvider>
        <CarrinhoPopup />
        <Topnav />
        <Mainav />

        <Routes>
          {/* Rotas do Site Principal */}
         <Route path="/home" element={<Home />} />
          <Route path="/doces" element={<ListaProdutos categoriaProp="doces" tituloCustom="Doces"/>} />
          <Route path="/salgados" element={<ListaProdutos categoriaProp="salgados" tituloCustom="Salgados"/>} />
          <Route path="/promocoes" element={<ListaProdutos categoriaProp="promocoes" tituloCustom="Promoções Imperdíveis" />} />
          <Route path="/todos" element={<ListaProdutos categoriaProp="todos" tituloCustom="Todos os Produtos" />} />
          <Route path="/cestas" element={<Cestas />} />
          <Route path="/bolos" element={<Bolos />} />
          <Route path="/entregaseretiradas" element={<Entregas />} />
          <Route path="/faleconosco" element={<FaleConosco />} />

          {/* Rota padrão */}
          <Route path="/" element={<Navigate to="/home" replace />} />

          {/* Rotas da Área Administrativa */}
          <Route path="/admin/login" element={<AdminLogin / >} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/produtos"
            element={
              <ProtectedRoute>
                <AdminProdutos />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/pedidos"
            element={
              <ProtectedRoute>
                <AdminPedidos />
              </ProtectedRoute>
            }
          />

           <Route
            path="/admin/recheios-bolo"
            element={
              <ProtectedRoute>
                <AdminRecheiosBolo />
              </ProtectedRoute>
            }
          />

           <Route
            path="/admin/depoimentos"
            element={
              <ProtectedRoute>
                <AdminDepoimentos />
              </ProtectedRoute>
            }
          />

          <Route
          path="/admin/galeria"
          element={
            <ProtectedRoute>
         <AdminGaleria />
           </ProtectedRoute>
           }
          />

          <Route
          path="/admin/cestas"
          element={
            <ProtectedRoute>
         <AdminCestas />
           </ProtectedRoute>
           }
          />

        </Routes>

        <Footer />
      </CarrinhoProvider>
    </Router>
  );
}

export default App;



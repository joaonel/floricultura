import { Routes, Route, Navigate } from "react-router-dom";

import RotaProtegida from "../components/RotaProtegida";

import Login from "../pages/Login";
import Cadastro from "../pages/Cadastro";
import RecuperarSenha from "../pages/RecuperarSenha";
import GerenciarProdutos from "../pages/GerenciarProdutos";
import AdminPedidos from "../pages/AdminPedidos";
import Loja from "../pages/Loja";
import Checkout from "../pages/Checkout";
import Pagamento from "../pages/Pagamento";
import MeusPedidos from "../pages/MeusPedidos";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route path="/cadastro" element={<Cadastro />} />

      <Route
        path="/recuperar-senha"
        element={<RecuperarSenha />}
      />

      {/* Área do administrador */}
      <Route
        path="/admin/produtos"
        element={
          <RotaProtegida perfilPermitido="ADMIN">
            <GerenciarProdutos />
          </RotaProtegida>
        }
      />

      <Route
        path="/admin/pedidos"
        element={
          <RotaProtegida perfilPermitido="ADMIN">
            <AdminPedidos />
          </RotaProtegida>
        }
      />

      {/* Área do cliente */}
      <Route
        path="/loja"
        element={
          <RotaProtegida perfilPermitido="USUARIO">
            <Loja />
          </RotaProtegida>
        }
      />

      <Route
        path="/checkout"
        element={
          <RotaProtegida perfilPermitido="USUARIO">
            <Checkout />
          </RotaProtegida>
        }
      />

      <Route
        path="/pagamento"
        element={
          <RotaProtegida perfilPermitido="USUARIO">
            <Pagamento />
          </RotaProtegida>
        }
      />

      <Route
        path="/meus-pedidos"
        element={
          <RotaProtegida perfilPermitido="USUARIO">
            <MeusPedidos />
          </RotaProtegida>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}

export default AppRoutes;

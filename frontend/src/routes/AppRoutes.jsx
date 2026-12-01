
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Cadastro from "../pages/Cadastro";
import RecuperarSenha from "../pages/RecuperarSenha";
import GerenciarProdutos from "../pages/GerenciarProdutos";
import Loja from "../pages/Loja";
import Checkout from "../pages/Checkout";
import Pagamento from "../pages/Pagamento";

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

      <Route
        path="/admin/produtos"
        element={<GerenciarProdutos />}
      />

      <Route path="/loja" element={<Loja />} />

      <Route path="/checkout" element={<Checkout />} />

      <Route path="/pagamento" element={<Pagamento />} />

      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}

export default AppRoutes;

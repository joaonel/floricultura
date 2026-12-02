import { Navigate } from "react-router-dom";
import { obterSessao, rotaInicial } from "../services/sessao";

function RotaProtegida({ perfilPermitido, children }) {
  const sessao = obterSessao();

  if (!sessao) {
    return <Navigate to="/login" replace />;
  }

  if (perfilPermitido && sessao.perfil !== perfilPermitido) {
    return <Navigate to={rotaInicial(sessao.perfil)} replace />;
  }

  return children;
}

export default RotaProtegida;

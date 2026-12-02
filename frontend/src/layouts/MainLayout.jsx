
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  CircleUserRound,
  LogOut,
} from "lucide-react";

import logo from "../assets/logo.png";
import { useCarrinho } from "../contexts/CarrinhoContext";
<<<<<<< HEAD
import { encerrarSessao, obterSessao } from "../services/sessao";

function MainLayout({ children }) {
  const { quantidadeTotal, limparCarrinho } = useCarrinho();

  const nomeUsuario = obterSessao()?.nome ?? "Cliente";

  function sair() {
    encerrarSessao();
    limparCarrinho();
  }
=======

function MainLayout({ children }) {
  const { quantidadeTotal } = useCarrinho();
>>>>>>> origin/main

  return (
    <div className="min-h-screen flex flex-col bg-background">

      {/* Cabeçalho */}
      <header className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">

          <Link to="/loja" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Criativa Floricultura"
              className="w-14 h-14 rounded-full bg-white object-contain"
            />

            <div>
              <h1 className="font-semibold text-lg">
                Criativa Floricultura
              </h1>

              <p className="hidden sm:block text-xs text-white/70">
                Natureza que transforma
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-4 sm:gap-6">

            <div className="hidden sm:flex items-center gap-2">
              <CircleUserRound size={23} />
<<<<<<< HEAD
              <span className="text-sm">{nomeUsuario}</span>
=======
              <span className="text-sm">Cliente</span>
>>>>>>> origin/main
            </div>

            <Link
              to="/checkout"
              aria-label={`Carrinho com ${quantidadeTotal} itens`}
              className="relative hover:text-gold transition-colors"
            >
              <ShoppingCart size={25} />

              <span className="absolute -top-2 -right-3 bg-gold text-text-primary text-xs font-semibold min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                {quantidadeTotal}
              </span>
            </Link>

            <Link
              to="/login"
<<<<<<< HEAD
              onClick={sair}
=======
>>>>>>> origin/main
              className="flex items-center gap-2 hover:text-gold transition-colors"
              aria-label="Sair"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline text-sm">
                Sair
              </span>
            </Link>

          </div>
        </div>
      </header>

      {/* Navegação */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-6">

          <Link
            to="/loja"
            className="py-4 text-sm font-medium text-primary hover:text-primary-dark"
          >
            Início
          </Link>

          <Link
            to="/checkout"
            className="py-4 text-sm font-medium text-primary hover:text-primary-dark"
          >
            Meu carrinho
          </Link>

<<<<<<< HEAD
          <Link
            to="/meus-pedidos"
            className="py-4 text-sm font-medium text-primary hover:text-primary-dark"
          >
            Meus pedidos
          </Link>

=======
>>>>>>> origin/main
        </div>
      </nav>

      {/* Conteúdo */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {children}
      </main>

      {/* Rodapé */}
      <footer className="bg-white border-t border-gray-200 py-8 text-center">

        <p className="font-medium text-primary">
          Criativa Floricultura
        </p>

        <p className="text-sm text-text-secondary mt-2">
          Cultivando beleza e bons momentos.
        </p>

        <p className="text-xs text-text-secondary mt-4">
          © 2026 Criativa Floricultura
        </p>

      </footer>

    </div>
  );
}

export default MainLayout;

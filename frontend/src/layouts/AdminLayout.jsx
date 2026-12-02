
<<<<<<< HEAD
import { Link, NavLink } from "react-router-dom";
import {
  Package,
  ClipboardList,
=======
import { Link } from "react-router-dom";
import {
  Package,
>>>>>>> origin/main
  LogOut,
  CircleUserRound,
} from "lucide-react";

import logo from "../assets/logo.png";
<<<<<<< HEAD
import { encerrarSessao, obterSessao } from "../services/sessao";

function estiloLink({ isActive }) {
  return `inline-flex items-center gap-2 py-4 border-b-2 text-sm font-medium transition-colors ${
    isActive
      ? "border-primary text-primary"
      : "border-transparent text-text-secondary hover:text-primary"
  }`;
}

function AdminLayout({ children }) {
  const nomeUsuario = obterSessao()?.nome ?? "Administrador";

=======

function AdminLayout({ children }) {
>>>>>>> origin/main
  return (
    <div className="min-h-screen flex flex-col bg-background">

      {/* Cabeçalho */}
      <header className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Criativa Floricultura"
              className="w-14 h-14 rounded-full object-contain bg-white"
            />

            <div>
              <h1 className="font-semibold text-lg">
                Criativa Floricultura
              </h1>

              <p className="text-xs text-white/70">
                Painel administrativo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5">

            <div className="hidden sm:flex items-center gap-2">
              <CircleUserRound size={24} />
              <span className="text-sm">
<<<<<<< HEAD
                {nomeUsuario}
=======
                Administrador
>>>>>>> origin/main
              </span>
            </div>

            <Link
              to="/login"
<<<<<<< HEAD
              onClick={encerrarSessao}
=======
>>>>>>> origin/main
              className="flex items-center gap-2 text-sm hover:text-gold transition-colors"
            >
              <LogOut size={19} />
              <span className="hidden sm:inline">
                Sair
              </span>
            </Link>

          </div>
        </div>
      </header>

      {/* Navegação administrativa */}
      <nav className="bg-white border-b border-gray-200">
<<<<<<< HEAD
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-6">

          <NavLink to="/admin/produtos" className={estiloLink}>
            <Package size={19} />
            Produtos
          </NavLink>

          <NavLink to="/admin/pedidos" className={estiloLink}>
            <ClipboardList size={19} />
            Pedidos
          </NavLink>
=======
        <div className="max-w-7xl mx-auto px-4 sm:px-8">

          <Link
            to="/admin/produtos"
            className="inline-flex items-center gap-2 py-4 border-b-2 border-primary text-primary font-medium text-sm"
          >
            <Package size={19} />
            Produtos
          </Link>
>>>>>>> origin/main

        </div>
      </nav>

      {/* Conteúdo principal */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {children}
      </main>

      {/* Rodapé */}
      <footer className="py-6 text-center text-sm text-text-secondary">
        Criativa Floricultura © 2026
      </footer>

    </div>
  );
}

export default AdminLayout;

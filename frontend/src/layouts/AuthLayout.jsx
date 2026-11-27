
import logo from "../assets/logo.png";

function AuthLayout({ children }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-10">

      {/* Logo da floricultura */}
      <img
        src={logo}
        alt="Criativa Floricultura"
        className="w-40 h-auto object-contain mb-8"
      />

      {/* Caixa do formulário */}
      <div className="w-full max-w-105 bg-surface border border-gray-200 rounded-xl p-6 sm:p-9 shadow-sm">
        {children}
      </div>

      {/* Rodapé */}
      <footer className="mt-8 text-sm text-text-secondary text-center">
        Criativa Floricultura © 2026
      </footer>

    </main>
  );
}

export default AuthLayout;


import { useEffect, useState } from "react";
import {
  Search,
  Leaf,
  Flower2,
  PackageOpen,
  ArrowDown,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import ProdutoCard from "../components/loja/ProdutoCard";

import { listarProdutos } from "../services/produtoService";

function Loja() {
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todas");

  const categorias = [
    "Todas",
    "Plantas",
    "Flores",
    "Jardinagem",
  ];

  useEffect(() => {
    listarProdutos()
      .then(setProdutos)
      .catch((erro) => setErro(erro.message));
  }, []);

  const produtosFiltrados = produtos.filter((produto) => {
    const termo = busca.trim().toLowerCase();

    const correspondeBusca =
      produto.nome.toLowerCase().includes(termo) ||
      (produto.descricao || "").toLowerCase().includes(termo);

    const correspondeCategoria =
      categoria === "Todas" ||
      produto.categoria === categoria;

    return correspondeBusca && correspondeCategoria;
  });

  function limparFiltros() {
    setBusca("");
    setCategoria("Todas");
  }

  return (
    <MainLayout>

      {erro && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {erro}
        </div>
      )}

      {/* Banner principal */}
      <section className="relative overflow-hidden rounded-2xl bg-green-100 px-8 sm:px-14 py-12 sm:py-16 mb-10">

        <Leaf
          size={260}
          strokeWidth={0.6}
          className="absolute -right-10 -bottom-16 text-primary/10 rotate-12"
        />

        <Flower2
          size={160}
          strokeWidth={0.7}
          className="absolute right-20 -top-12 text-primary/10"
        />

        <div className="relative max-w-xl">

          <p className="text-xs sm:text-sm tracking-widest font-semibold text-primary uppercase mb-4">
            Cultive bons momentos
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-primary-dark leading-tight">
            Mais vida para o seu ambiente.
          </h2>

          <p className="text-primary/80 mt-5 leading-relaxed">
            Encontre flores, plantas e tudo o que você precisa
            para transformar seu espaço com a beleza da natureza.
          </p>

          <a
            href="#catalogo"
            className="inline-flex items-center gap-2 mt-7 bg-gold hover:bg-gold-dark text-text-primary font-semibold px-5 py-3 rounded-md transition-colors text-sm"
          >
            Conheça nossos produtos
            <ArrowDown size={17} />
          </a>

        </div>
      </section>

      {/* Pesquisa */}
      <section id="catalogo" className="scroll-mt-8">

        <div className="flex items-center gap-3 bg-white border border-gray-300 rounded-lg px-4 focus-within:border-primary">

          <Search size={22} className="text-primary" />

          <input
            type="search"
            value={busca}
            onChange={(event) => setBusca(event.target.value)}
            placeholder="O que você está procurando?"
            aria-label="Pesquisar produtos"
            className="w-full py-4 text-sm outline-none bg-transparent"
          />

        </div>

        {/* Categorias */}
        <div className="flex flex-wrap gap-3 mt-5 mb-9">

          {categorias.map((item) => (
            <button
              key={item}
              onClick={() => setCategoria(item)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                categoria === item
                  ? "bg-primary border-primary text-white"
                  : "bg-white border-primary/30 text-primary hover:bg-green-50"
              }`}
            >
              {item === "Todas" ? "Todos" : item}
            </button>
          ))}

        </div>

        {/* Título do catálogo */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

          <h2 className="text-2xl font-semibold text-text-primary">
            Nossos produtos
          </h2>

          <span className="text-sm text-text-secondary">
            {produtosFiltrados.length}{" "}
            {produtosFiltrados.length === 1
              ? "produto"
              : "produtos"}
          </span>

        </div>

        {/* Produtos */}
        {produtosFiltrados.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {produtosFiltrados.map((produto) => (
              <ProdutoCard
                key={`${produto.id}-${produto.imagem || ""}`}
                produto={produto}
              />
            ))}

          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl py-20 px-6 flex flex-col items-center text-center">

            <PackageOpen
              size={64}
              strokeWidth={1.3}
              className="text-primary/40 mb-5"
            />

            <h3 className="text-xl font-semibold text-text-primary">
              {produtos.length === 0
                ? "Novidades em breve!"
                : "Nenhum produto encontrado"}
            </h3>

            <p className="text-sm text-text-secondary mt-2 max-w-sm">
              {produtos.length === 0
                ? "Estamos preparando nosso catálogo. Em breve você encontrará nossos produtos aqui."
                : "Tente pesquisar por outro nome ou selecionar uma categoria diferente."}
            </p>

            {produtos.length > 0 && (
              <button
                onClick={limparFiltros}
                className="mt-5 text-sm font-medium text-primary hover:underline"
              >
                Limpar filtros
              </button>
            )}

          </div>
        )}

      </section>

    </MainLayout>
  );
}

export default Loja;

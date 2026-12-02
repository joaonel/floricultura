
import { useEffect, useState } from "react";
import {
  Package,
  PackageCheck,
  PackageX,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

import AdminLayout from "../layouts/AdminLayout";
import ProdutoForm from "../components/admin/ProdutoForm";
import ProdutoTabela from "../components/admin/ProdutoTabela";

import {
  listarProdutos,
  adicionarProduto,
  atualizarProduto,
  excluirProduto,
} from "../services/produtoService";

function GerenciarProdutos() {
  const [produtos, setProdutos] = useState([]);

  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todas");

  const [modalAberto, setModalAberto] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState(null);
  const [produtoExcluindo, setProdutoExcluindo] = useState(null);

  const [mensagem, setMensagem] = useState("");

  const [erro, setErro] = useState("");

  useEffect(() => {
    listarProdutos()
      .then(setProdutos)
      .catch((erro) => setErro(erro.message));
  }, []);

  const produtosFiltrados = produtos.filter((produto) => {
    const correspondeBusca = produto.nome
      .toLowerCase()
      .includes(busca.trim().toLowerCase());

    const correspondeCategoria =
      categoria === "Todas" ||
      produto.categoria === categoria;

    return correspondeBusca && correspondeCategoria;
  });

  const totalProdutos = produtos.length;

  const emEstoque = produtos.filter(
    (produto) => produto.estoque > 0
  ).length;

  const semEstoque = produtos.filter(
    (produto) => produto.estoque === 0
  ).length;

  const indicadores = [
    {
      titulo: "Total de produtos",
      valor: totalProdutos,
      icone: Package,
      cor: "bg-green-50 text-primary",
    },
    {
      titulo: "Em estoque",
      valor: emEstoque,
      icone: PackageCheck,
      cor: "bg-green-100 text-green-700",
    },
    {
      titulo: "Sem estoque",
      valor: semEstoque,
      icone: PackageX,
      cor: "bg-red-50 text-red-600",
    },
  ];

  function abrirCadastro() {
    setProdutoEditando(null);
    setMensagem("");
    setModalAberto(true);
  }

  function abrirEdicao(produto) {
    setProdutoEditando(produto);
    setMensagem("");
    setModalAberto(true);
  }

  function fecharModal() {
    setModalAberto(false);
    setProdutoEditando(null);
  }

async function handleSalvar(dados) {
  setErro("");
  setMensagem("");

  try {
    if (produtoEditando) {
      await atualizarProduto(produtoEditando.id, dados);

      setMensagem("Produto atualizado com sucesso!");
    } else {
      await adicionarProduto(dados);

      setMensagem("Produto cadastrado com sucesso!");
    }

    setProdutos(await listarProdutos());
    fecharModal();
  } catch (erro) {
    setErro(erro.message);
  }
}

async function confirmarExclusao() {
  if (!produtoExcluindo) return;

  setErro("");
  setMensagem("");

  try {
    await excluirProduto(produtoExcluindo.id);

    setProdutos(await listarProdutos());
    setProdutoExcluindo(null);
    setMensagem("Produto excluído com sucesso!");
  } catch (erro) {
    setErro(erro.message);
  }
}

  return (
    <AdminLayout>

      {/* Título */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-text-primary">
          Gerenciamento de produtos
        </h2>

        <p className="text-text-secondary mt-2">
          Gerencie os produtos e o estoque da sua floricultura.
        </p>
      </div>

      {/* Indicadores */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

        {indicadores.map(({ titulo, valor, icone: Icone, cor }) => (
          <div
            key={titulo}
            className="bg-white border border-gray-200 rounded-xl p-5 flex items-center gap-4 shadow-sm"
          >

            <div className={`p-3 rounded-lg ${cor}`}>
              <Icone size={26} />
            </div>

            <div>
              <p className="text-sm text-text-secondary">
                {titulo}
              </p>

              <p className="text-3xl font-semibold text-text-primary mt-1">
                {valor}
              </p>
            </div>

          </div>
        ))}

      </div>

      {/* Mensagens */}

      {erro && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {erro}
        </div>
      )}

      {mensagem && (
        <div
          role="status"
          className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          {mensagem}
        </div>
      )}

      {/* Área de produtos */}
      <section className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

        <div className="p-5 sm:p-6">

          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

            <h3 className="text-lg font-semibold text-text-primary">
              Produtos cadastrados
            </h3>

            <button
              onClick={abrirCadastro}
              className="flex items-center gap-2 bg-gold hover:bg-gold-dark text-text-primary px-4 py-3 rounded-md text-sm font-semibold transition-colors"
            >
              <Plus size={19} />
              Adicionar produto
            </button>

          </div>

          {/* Pesquisa e filtros */}
          <div className="flex flex-col sm:flex-row gap-3">

            <div className="flex flex-1 items-center gap-2 border border-gray-300 rounded-md px-3 focus-within:border-primary">

              <Search
                size={19}
                className="text-text-secondary"
              />

              <input
                type="search"
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
                placeholder="Pesquisar produto..."
                aria-label="Pesquisar produto"
                className="w-full py-3 text-sm outline-none bg-transparent"
              />

            </div>

            <select
              value={categoria}
              onChange={(event) => setCategoria(event.target.value)}
              aria-label="Filtrar por categoria"
              className="border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-primary bg-white"
            >
              <option value="Todas">
                Todas as categorias
              </option>

              <option value="Plantas">Plantas</option>
              <option value="Flores">Flores</option>
              <option value="Jardinagem">Jardinagem</option>
            </select>

          </div>
        </div>

        <ProdutoTabela
          produtos={produtosFiltrados}
          onEditar={abrirEdicao}
          onExcluir={setProdutoExcluindo}
        />

        <div className="border-t border-gray-200 px-6 py-4 text-sm text-text-secondary">
          Exibindo {produtosFiltrados.length} de {produtos.length} produtos
        </div>

      </section>

      {/* Modal de cadastro e edição */}
      {modalAberto && (
        <ProdutoForm
          key={produtoEditando?.id ?? "novo"}
          produto={produtoEditando}
          onSalvar={handleSalvar}
          onFechar={fecharModal}
        />
      )}

      {/* Confirmação de exclusão */}
      {produtoExcluindo && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">

          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="excluir-titulo"
            className="w-full max-w-sm bg-white rounded-xl shadow-xl p-6"
          >

            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
              <Trash2 size={24} />
            </div>

            <h3
              id="excluir-titulo"
              className="text-xl font-semibold"
            >
              Excluir produto?
            </h3>

            <p className="text-sm text-text-secondary mt-3">
              Deseja realmente excluir{" "}
              <strong>{produtoExcluindo.nome}</strong>?
              Essa ação não poderá ser desfeita.
            </p>

            <div className="flex gap-3 mt-6">

              <button
                onClick={() => setProdutoExcluindo(null)}
                className="flex-1 border border-gray-300 rounded-md py-3 text-sm font-medium hover:bg-gray-100"
              >
                Cancelar
              </button>

              <button
                onClick={confirmarExclusao}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-md py-3 text-sm font-medium"
              >
                Excluir
              </button>

            </div>
          </div>
        </div>
      )}

    </AdminLayout>
  );
}

export default GerenciarProdutos;


import {
  Pencil,
  Trash2,
  Package,
  ImageOff,
} from "lucide-react";

function ProdutoTabela({ produtos, onEditar, onExcluir }) {
  function formatarPreco(preco) {
    return Number(preco).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  if (produtos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-text-secondary">

        <Package
          size={48}
          className="text-primary/40 mb-4"
        />

        <h3 className="font-medium text-text-primary">
          Nenhum produto encontrado
        </h3>

        <p className="text-sm mt-1 text-center">
          Adicione um produto ou altere os filtros de pesquisa.
        </p>

      </div>
    );
  }

  return (
    <div className="overflow-x-auto">

      <table className="w-full text-sm text-left">

        <thead className="bg-background text-text-secondary">
          <tr>
            <th className="px-4 py-4 font-medium">Produto</th>
            <th className="px-4 py-4 font-medium">Categoria</th>
            <th className="px-4 py-4 font-medium">Preço</th>
            <th className="px-4 py-4 font-medium">Estoque</th>
            <th className="px-4 py-4 font-medium">Status</th>
            <th className="px-4 py-4 font-medium text-right">
              Ações
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">

          {produtos.map((produto) => (
            <tr
              key={produto.id}
              className="hover:bg-background/70 transition-colors"
            >

              {/* Produto */}
              <td className="px-4 py-4">
                <div className="flex items-center gap-3 min-w-48">

                  <div className="w-14 h-14 rounded-lg bg-background flex items-center justify-center overflow-hidden shrink-0">

                    {produto.imagem ? (
                      <img
                        src={produto.imagem}
                        alt={produto.nome}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageOff
                        size={22}
                        className="text-primary/50"
                      />
                    )}

                  </div>

                  <div>
                    <p className="font-medium text-text-primary">
                      {produto.nome}
                    </p>

                    <p className="text-xs text-text-secondary max-w-48 truncate mt-1">
                      {produto.descricao || "Sem descrição"}
                    </p>
                  </div>

                </div>
              </td>

              {/* Categoria */}
              <td className="px-4 py-4">
                {produto.categoria}
              </td>

              {/* Preço */}
              <td className="px-4 py-4 whitespace-nowrap font-medium">
                {formatarPreco(produto.preco)}
              </td>

              {/* Estoque */}
              <td className="px-4 py-4 whitespace-nowrap">
                {produto.estoque} un.
              </td>

              {/* Status */}
              <td className="px-4 py-4 whitespace-nowrap">

                <span
                  className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                    produto.estoque > 0
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {produto.estoque > 0
                    ? "Disponível"
                    : "Esgotado"}
                </span>

              </td>

              {/* Ações */}
              <td className="px-4 py-4">

                <div className="flex items-center justify-end gap-2">

                  <button
                    onClick={() => onEditar(produto)}
                    title="Editar produto"
                    aria-label={`Editar ${produto.nome}`}
                    className="p-2 rounded-md text-primary hover:bg-green-100 transition-colors"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => onExcluir(produto)}
                    title="Excluir produto"
                    aria-label={`Excluir ${produto.nome}`}
                    className="p-2 rounded-md text-red-600 hover:bg-red-100 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </td>

            </tr>
          ))}

        </tbody>
      </table>
    </div>
  );
}

export default ProdutoTabela;

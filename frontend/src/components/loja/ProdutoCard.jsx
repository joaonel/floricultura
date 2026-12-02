
import { useState } from "react";
import {
  ShoppingCart,
  ImageOff,
  Check,
} from "lucide-react";

import { useCarrinho } from "../../contexts/CarrinhoContext";

function ProdutoCard({ produto }) {
  const { itens, adicionarItem } = useCarrinho();

  const [imagemErro, setImagemErro] = useState(false);

  const itemCarrinho = itens.find(
    (item) => item.id === produto.id
  );

  const quantidadeCarrinho = itemCarrinho?.quantidade ?? 0;

  const esgotado = produto.estoque <= 0;

  const limiteAtingido =
    quantidadeCarrinho >= produto.estoque;

  const precoFormatado = Number(produto.preco).toLocaleString(
    "pt-BR",
    {
      style: "currency",
      currency: "BRL",
    }
  );

  return (
    <article className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">

      {/* Imagem */}
      <div className="relative aspect-square bg-green-50 overflow-hidden">

        {produto.imagem && !imagemErro ? (
          <img
            src={produto.imagem}
            alt={produto.nome}
            onError={() => setImagemErro(true)}
            loading="lazy"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-primary/40">
            <ImageOff size={42} />
            <span className="text-xs">
              Imagem indisponível
            </span>
          </div>
        )}

        {esgotado && (
          <span className="absolute top-3 right-3 bg-gray-800 text-white text-xs px-3 py-1 rounded-full">
            Esgotado
          </span>
        )}

      </div>

      {/* Informações */}
      <div className="p-5 flex flex-col flex-1">

        <span className="text-xs font-medium text-primary mb-2">
          {produto.categoria}
        </span>

        <h2 className="text-lg font-semibold text-text-primary">
          {produto.nome}
        </h2>

        <p className="text-sm text-text-secondary mt-2 mb-4 line-clamp-3">
          {produto.descricao || "Produto da Criativa Floricultura."}
        </p>

        <div className="mt-auto">

          <p className="text-2xl font-bold text-primary">
            {precoFormatado}
          </p>

          <p className="text-xs text-text-secondary mt-1">
            {esgotado
              ? "Produto indisponível"
              : `${produto.estoque} unidades disponíveis`}
          </p>

          <button
            type="button"
            disabled={esgotado || limiteAtingido}
            onClick={() => adicionarItem(produto)}
            className={`mt-4 w-full flex items-center justify-center gap-2 rounded-md py-3 px-3 text-sm font-semibold transition-colors ${
              esgotado || limiteAtingido
                ? "bg-disabled text-text-secondary"
                : "bg-gold hover:bg-gold-dark text-text-primary"
            }`}
          >
            {esgotado ? (
              "Esgotado"
            ) : limiteAtingido ? (
              <>
                <Check size={18} />
                Limite atingido
              </>
            ) : (
              <>
                <ShoppingCart size={18} />
                Adicionar ao carrinho
              </>
            )}
          </button>

          {quantidadeCarrinho > 0 && (
            <p className="text-center text-xs text-primary mt-2">
              {quantidadeCarrinho} no seu carrinho
            </p>
          )}

        </div>
      </div>

    </article>
  );
}

export default ProdutoCard;

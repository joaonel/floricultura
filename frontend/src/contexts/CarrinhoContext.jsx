
import { createContext, useContext, useState } from "react";

const CarrinhoContext = createContext(null);

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  function adicionarItem(produto) {
    setItens((anteriores) => {
      const existente = anteriores.find(
        (item) => item.id === produto.id
      );

      if (produto.estoque <= 0) {
        return anteriores;
      }

      if (existente) {
        if (existente.quantidade >= produto.estoque) {
          return anteriores;
        }

        return anteriores.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }

      return [
        ...anteriores,
        {
          ...produto,
          quantidade: 1,
        },
      ];
    });
  }

  function removerItem(id) {
    setItens((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );
  }

  function alterarQuantidade(id, quantidade) {
    if (!Number.isInteger(quantidade)) return;

    if (quantidade <= 0) {
      removerItem(id);
      return;
    }

    setItens((anteriores) =>
      anteriores.map((item) =>
        item.id === id
          ? {
              ...item,
              quantidade: Math.min(quantidade, item.estoque),
            }
          : item
      )
    );
  }

  function limparCarrinho() {
    setItens([]);
  }

  const quantidadeTotal = itens.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  const valorTotal = itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  );

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        adicionarItem,
        removerItem,
        alterarQuantidade,
        limparCarrinho,
        quantidadeTotal,
        valorTotal,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCarrinho() {
  return useContext(CarrinhoContext);
}


const STORAGE_KEY = "floricultura_produtos";

export function listarProdutos() {
  const produtos = localStorage.getItem(STORAGE_KEY);

  return produtos ? JSON.parse(produtos) : [];
}

function salvarProdutos(produtos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
}

export function adicionarProduto(dados) {
  const produtos = listarProdutos();

  const novoProduto = {
    ...dados,
    id: crypto.randomUUID(),
    preco: Number(dados.preco),
    estoque: Number(dados.estoque),
  };

  produtos.push(novoProduto);
  salvarProdutos(produtos);

  return novoProduto;
}

export function atualizarProduto(id, dados) {
  const produtos = listarProdutos();

  const atualizados = produtos.map((produto) =>
    produto.id === id
      ? {
          ...produto,
          ...dados,
          id,
          preco: Number(dados.preco),
          estoque: Number(dados.estoque),
        }
      : produto
  );

  salvarProdutos(atualizados);
}

export function excluirProduto(id) {
  const produtos = listarProdutos();

  const atualizados = produtos.filter(
    (produto) => produto.id !== id
  );

  salvarProdutos(atualizados);
}

export function baixarEstoque(itens) {
  const produtos = listarProdutos();

  // Verifica a disponibilidade de todos os itens
  const compraValida = itens.every((item) => {
    const produto = produtos.find(
      (p) => p.id === item.id
    );

    return (
      produto &&
      Number.isInteger(item.quantidade) &&
      item.quantidade > 0 &&
      produto.estoque >= item.quantidade &&
      produto.preco === item.preco
    );
  });

  if (!compraValida || itens.length === 0) {
    return false;
  }

  // Desconta as quantidades compradas
  const produtosAtualizados = produtos.map((produto) => {
    const itemComprado = itens.find(
      (item) => item.id === produto.id
    );

    if (!itemComprado) {
      return produto;
    }

    return {
      ...produto,
      estoque: produto.estoque - itemComprado.quantidade,
    };
  });

  salvarProdutos(produtosAtualizados);

  return true;
}

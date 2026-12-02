
const API =
  import.meta.env.VITE_PRODUTO_API_URL ||
  "http://localhost:8081/api/produtos";

async function requisicao(url = "", opcoes = {}) {
  const resposta = await fetch(`${API}${url}`, {
    ...opcoes,
    headers: {
      "Content-Type": "application/json",
      ...opcoes.headers,
    },
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao acessar produtos.");
  }

  return dados;
}

export async function listarProdutos() {
  return requisicao();
}

export async function adicionarProduto(dados) {
  return requisicao("", {
    method: "POST",
    body: JSON.stringify(dados),
  });
}

export async function atualizarProduto(id, dados) {
  return requisicao(`/${id}`, {
    method: "PUT",
    body: JSON.stringify(dados),
  });
}

export async function excluirProduto(id) {
  return requisicao(`/${id}`, {
    method: "DELETE",
  });
}

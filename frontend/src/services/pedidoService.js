const API = import.meta.env.VITE_PEDIDO_API_URL
  || "http://localhost:8082/api/pedidos";

async function requisicao(url, opcoes = {}) {
  let resposta;

  try {
    resposta = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...opcoes,
    });
  } catch {
    throw new Error(
      "Não foi possível conectar ao servidor de pedidos. Verifique se ele está ligado."
    );
  }

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao processar a solicitação.");
  }

  return dados;
}

// Cria o pedido. O servidor calcula o total, desconta o estoque e registra o pagamento.
export function criarPedido(dados) {
  return requisicao(API, {
    method: "POST",
    body: JSON.stringify(dados),
  });
}

export function listarMeusPedidos(usuarioId) {
  return requisicao(`${API}/usuario/${usuarioId}`);
}

export function listarTodosPedidos() {
  return requisicao(API);
}

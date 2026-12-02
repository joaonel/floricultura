const API = import.meta.env.VITE_AUTH_API_URL
  || "http://localhost:8080/api/auth";

async function post(rota, corpo) {
  const resposta = await fetch(`${API}/${rota}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
  });

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(dados.mensagem || "Erro ao conectar com o servidor.");
  }

  return dados;
}

export const cadastrar = (nome, email, senha) =>
  post("cadastro", { nome, email, senha });

export const entrar = (email, senha) =>
  post("login", { email, senha });
const CHAVE = "floricultura_sessao";

export function salvarSessao(dados) {
  localStorage.setItem(CHAVE, JSON.stringify(dados));
}

export function obterSessao() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE));
  } catch {
    return null;
  }
}

export function encerrarSessao() {
  localStorage.removeItem(CHAVE);
}

export function rotaInicial(perfil) {
  return perfil === "ADMIN" ? "/admin/produtos" : "/loja";
}

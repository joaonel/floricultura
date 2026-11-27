
export function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validarNome(nome) {
  return nome.trim().length >= 3;
}

export function validarSenha(senha) {
  return senha.length >= 8;
}

export function validarConfirmacaoSenha(senha, confirmacao) {
  return senha === confirmacao && confirmacao.length > 0;
}

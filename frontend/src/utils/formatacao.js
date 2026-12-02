export function formatarPreco(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatarData(valor) {
  if (!valor) return "";

  let data;

  if (Array.isArray(valor)) {
    // Formato [ano, mes, dia, hora, minuto, segundo]
    const [ano, mes, dia, hora = 0, minuto = 0, segundo = 0] = valor;
    data = new Date(ano, mes - 1, dia, hora, minuto, segundo);
  } else {
    // O servidor envia algo como 2026-12-01T21:30:00.123456
    data = new Date(String(valor).slice(0, 19));
  }

  return data.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

export function rotuloMetodo(metodo) {
  return metodo === "pix" ? "Pix" : "Cartão";
}

export function rotuloRecebimento(recebimento) {
  return recebimento === "entrega" ? "Entrega" : "Retirada na loja";
}

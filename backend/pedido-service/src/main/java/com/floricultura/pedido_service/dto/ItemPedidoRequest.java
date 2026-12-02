package com.floricultura.pedido_service.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

// O cliente informa apenas o produto e a quantidade. O preco vem do servidor.
public record ItemPedidoRequest(
        @NotNull Long produtoId,
        @NotNull @Min(1) Integer quantidade) {
}

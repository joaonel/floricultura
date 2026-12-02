package com.floricultura.pedido_service.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

public record PedidoRequest(
        @NotNull Long usuarioId,
        @Size(max = 255) String clienteNome,
        @NotBlank @Pattern(regexp = "retirada|entrega") String recebimento,
        @Valid EnderecoRequest endereco,
        @NotBlank @Pattern(regexp = "pix|cartao") String metodo,
        @NotEmpty @Valid List<ItemPedidoRequest> itens) {
}

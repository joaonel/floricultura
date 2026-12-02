package com.floricultura.pedido_service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record EnderecoRequest(
        @NotBlank @Size(max = 255) String rua,
        @NotBlank @Size(max = 20) String numero,
        @NotBlank @Size(max = 255) String bairro,
        @Size(max = 255) String complemento) {
}

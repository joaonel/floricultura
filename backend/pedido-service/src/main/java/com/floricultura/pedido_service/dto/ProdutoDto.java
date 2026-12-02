package com.floricultura.pedido_service.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.math.BigDecimal;

// Dados do produto devolvidos pelo produto-service (os demais campos sao ignorados)
@JsonIgnoreProperties(ignoreUnknown = true)
public record ProdutoDto(
        Long id,
        String nome,
        BigDecimal preco,
        Integer estoque) {
}

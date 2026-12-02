package com.floricultura.pedido_service.exception;

import org.springframework.http.HttpStatus;

public class PedidoException extends RuntimeException {

    private final HttpStatus status;

    public PedidoException(HttpStatus status, String mensagem) {
        super(mensagem);
        this.status = status;
    }

    public HttpStatus getStatus() {
        return status;
    }
}

package com.floricultura.pedido_service.controller;

import com.floricultura.pedido_service.dto.PedidoRequest;
import com.floricultura.pedido_service.model.Pedido;
import com.floricultura.pedido_service.repository.PedidoRepository;
import com.floricultura.pedido_service.service.PedidoService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    private final PedidoRepository repo;
    private final PedidoService service;

    public PedidoController(PedidoRepository repo, PedidoService service) {
        this.repo = repo;
        this.service = service;
    }

    // Cria o pedido (calcula o total, desconta o estoque e registra o pagamento)
    @PostMapping
    public ResponseEntity<Pedido> criar(@Valid @RequestBody PedidoRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.criar(req));
    }

    // Pedidos de um cliente (tela "Meus pedidos")
    @GetMapping("/usuario/{usuarioId}")
    public List<Pedido> listarDoUsuario(@PathVariable Long usuarioId) {
        return repo.findByUsuarioIdOrderByIdDesc(usuarioId);
    }

    // Todos os pedidos (tela do administrador)
    @GetMapping
    public List<Pedido> listarTodos() {
        return repo.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }
}

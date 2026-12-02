package com.floricultura.auth_service.controller;

import com.floricultura.auth_service.dto.CadastroRequest;
import com.floricultura.auth_service.dto.LoginRequest;
import com.floricultura.auth_service.model.Usuario;
import com.floricultura.auth_service.repository.UsuarioRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UsuarioRepository repo;
    private final PasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthController(UsuarioRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/cadastro")
    public ResponseEntity<?> cadastrar(@Valid @RequestBody CadastroRequest req) {
        String email = req.email().trim().toLowerCase();

        if (repo.existsByEmail(email)) {
            return ResponseEntity.status(409)
                    .body(Map.of("mensagem", "E-mail já cadastrado."));
        }

        Usuario u = new Usuario();
        u.setNome(req.nome().trim());
        u.setEmail(email);
        u.setSenhaHash(encoder.encode(req.senha()));
        repo.save(u);

        return ResponseEntity.status(201)
                .body(Map.of("mensagem", "Cadastro realizado com sucesso."));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest req) {
        Optional<Usuario> usuario = repo.findByEmail(req.email().trim().toLowerCase());

        if (usuario.isEmpty() || !encoder.matches(req.senha(), usuario.get().getSenhaHash())) {
            return ResponseEntity.status(401)
                    .body(Map.of("mensagem", "E-mail ou senha inválidos."));
        }

        return ResponseEntity.ok(Map.of(
                "mensagem", "Login realizado com sucesso.",
                "id", usuario.get().getId(),
                "nome", usuario.get().getNome(),
                "perfil", usuario.get().getPerfil().name()));
    }
}
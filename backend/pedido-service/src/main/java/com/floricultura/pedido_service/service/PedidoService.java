package com.floricultura.pedido_service.service;

import com.floricultura.pedido_service.dto.ItemPedidoRequest;
import com.floricultura.pedido_service.dto.PedidoRequest;
import com.floricultura.pedido_service.dto.ProdutoDto;
import com.floricultura.pedido_service.exception.PedidoException;
import com.floricultura.pedido_service.model.ItemPedido;
import com.floricultura.pedido_service.model.Pedido;
import com.floricultura.pedido_service.repository.PedidoRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class PedidoService {

    private static final BigDecimal FRETE_ENTREGA = new BigDecimal("10.00");

    private static final String MENSAGEM_ESTOQUE =
            "Algum produto teve seu preço ou estoque alterado. "
                    + "Revise os itens do carrinho antes de continuar.";

    private final PedidoRepository repo;
    private final RestClient produtos;

    public PedidoService(PedidoRepository repo,
                         @Value("${produto-service.url}") String urlProdutos) {
        this.repo = repo;
        this.produtos = RestClient.builder().baseUrl(urlProdutos).build();
    }

    public Pedido criar(PedidoRequest req) {
        boolean entrega = "entrega".equals(req.recebimento());

        if (entrega && req.endereco() == null) {
            throw new PedidoException(HttpStatus.BAD_REQUEST,
                    "Informe o endereço de entrega.");
        }

        // Junta itens repetidos do mesmo produto
        Map<Long, Integer> quantidades = new LinkedHashMap<>();
        for (ItemPedidoRequest item : req.itens()) {
            quantidades.merge(item.produtoId(), item.quantidade(), Integer::sum);
        }

        BigDecimal subtotal = BigDecimal.ZERO;
        List<ItemPedido> itens = new ArrayList<>();
        List<Map<String, Object>> paraBaixa = new ArrayList<>();

        // Os precos vem do banco de produtos, nunca do navegador
        for (Map.Entry<Long, Integer> entrada : quantidades.entrySet()) {
            ProdutoDto produto = buscarProduto(entrada.getKey());
            int quantidade = entrada.getValue();

            if (produto.estoque() < quantidade) {
                throw new PedidoException(HttpStatus.CONFLICT,
                        "Estoque insuficiente para " + produto.nome() + ".");
            }

            subtotal = subtotal.add(produto.preco().multiply(BigDecimal.valueOf(quantidade)));

            ItemPedido item = new ItemPedido();
            item.setProdutoId(produto.id());
            item.setNome(produto.nome());
            item.setPrecoUnitario(produto.preco());
            item.setQuantidade(quantidade);
            itens.add(item);

            paraBaixa.add(Map.<String, Object>of(
                    "id", produto.id(),
                    "quantidade", quantidade,
                    "preco", produto.preco()));
        }

        baixarEstoque(paraBaixa);

        BigDecimal frete = entrega ? FRETE_ENTREGA : BigDecimal.ZERO;

        Pedido pedido = new Pedido();
        pedido.setUsuarioId(req.usuarioId());
        pedido.setClienteNome(req.clienteNome() == null ? null : req.clienteNome().trim());
        pedido.setRecebimento(req.recebimento());

        if (entrega) {
            pedido.setRua(req.endereco().rua().trim());
            pedido.setNumero(req.endereco().numero().trim());
            pedido.setBairro(req.endereco().bairro().trim());
            pedido.setComplemento(req.endereco().complemento() == null
                    ? "" : req.endereco().complemento().trim());
        }

        pedido.setFrete(frete);
        pedido.setTotal(subtotal.add(frete));
        pedido.setMetodo(req.metodo());
        // Pagamento simulado: o pedido ja nasce pago
        pedido.setStatus("PAGO");
        pedido.setCriadoEm(LocalDateTime.now());
        pedido.setItens(itens);

        return repo.save(pedido);
    }

    private ProdutoDto buscarProduto(Long id) {
        ProdutoDto produto;

        try {
            produto = produtos.get().uri("/{id}", id).retrieve().body(ProdutoDto.class);
        } catch (HttpClientErrorException.NotFound e) {
            throw new PedidoException(HttpStatus.NOT_FOUND,
                    "Um dos produtos do carrinho não existe mais.");
        } catch (ResourceAccessException e) {
            throw servicoIndisponivel();
        }

        if (produto == null) {
            throw new PedidoException(HttpStatus.NOT_FOUND,
                    "Um dos produtos do carrinho não existe mais.");
        }

        return produto;
    }

    private void baixarEstoque(List<Map<String, Object>> itens) {
        try {
            produtos.post()
                    .uri("/baixar-estoque")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of("itens", itens))
                    .retrieve()
                    .toBodilessEntity();
        } catch (HttpClientErrorException e) {
            throw new PedidoException(HttpStatus.CONFLICT, MENSAGEM_ESTOQUE);
        } catch (ResourceAccessException e) {
            throw servicoIndisponivel();
        }
    }

    private PedidoException servicoIndisponivel() {
        return new PedidoException(HttpStatus.SERVICE_UNAVAILABLE,
                "O serviço de produtos está indisponível. Tente novamente em instantes.");
    }
}

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

// --- Excecoes Semanticas de Dominio ---
class RequisicaoInvalidaException extends RuntimeException {
    public RequisicaoInvalidaException(String msg) { super(msg); }
}

class RecursoInexistenteException extends RuntimeException {
    public RecursoInexistenteException(String msg) { super(msg); }
}

class RegraDeDominioException extends RuntimeException {
    public RegraDeDominioException(String msg) { super(msg); }
}

// --- Entidades e Contratos DTO (Records Imutaveis) ---
record ProdutoEstoque(String sku, String nome, BigDecimal precoUnitario, int estoque, long versao) {}

record CriarPedidoRequest(String idempotencyKey, String sku, int quantidade, String cupom) {}

record PedidoResponse(Long id, String sku, int quantidade, BigDecimal valorFinal) {}

record RespostaApi(int status, PedidoResponse dados, String erroDetalhe) {
    static RespostaApi sucesso(int status, PedidoResponse dados) {
        return new RespostaApi(status, dados, null);
    }
    static RespostaApi erro(int status, String detalhe) {
        return new RespostaApi(status, null, detalhe);
    }
}

// --- Camada Repository ---
class ProdutoComercialRepository {
    private final Map<String, ProdutoEstoque> tabela = new HashMap<>();

    public void salvarInicial(ProdutoEstoque p) {
        tabela.put(p.sku(), p);
    }

    public Optional<ProdutoEstoque> findBySku(String sku) {
        return Optional.ofNullable(tabela.get(sku));
    }

    public ProdutoEstoque atualizarEstoqueComVersao(ProdutoEstoque lido, int novoEstoque) {
        ProdutoEstoque atual = tabela.get(lido.sku());
        if (atual.versao() != lido.versao()) {
            throw new RegraDeDominioException("Conflito de concorrencia @Version em " + lido.sku());
        }
        ProdutoEstoque salvo = new ProdutoEstoque(
                atual.sku(), atual.nome(), atual.precoUnitario(), novoEstoque, atual.versao() + 1);
        tabela.put(salvo.sku(), salvo);
        return salvo;
    }
}

// --- Camada Service ---
class PedidoComercialService {
    private final ProdutoComercialRepository produtoRepo;
    private final Map<String, PedidoResponse> cacheIdempotencia = new HashMap<>();
    private long sequenciaPedido = 0L;

    public PedidoComercialService(ProdutoComercialRepository produtoRepo) {
        this.produtoRepo = produtoRepo;
    }

    public PedidoResponse criarPedido(CriarPedidoRequest req) {
        // TODO 1: Valide req.idempotencyKey() e req.sku() nao nulos/isBlank e req.quantidade() > 0
        //         -> senao lance RequisicaoInvalidaException("Dados do pedido invalidos")

        // TODO 2: Se cacheIdempotencia ja contiver req.idempotencyKey(), retorne o PedidoResponse salvo imediatamente!

        // TODO 3: Busque o produto com produtoRepo.findBySku(req.sku()).orElseThrow(...)
        //         -> RecursoInexistenteException("SKU nao encontrado: " + req.sku())
        //         Se produto.estoque() < req.quantidade(), lance RegraDeDominioException("Estoque insuficiente para " + req.sku())

        // TODO 4: Atualize o estoque via produtoRepo.atualizarEstoqueComVersao(...),
        //         calcule valorFinal com BigDecimal (desconto de 10% se cupom for "VIP10", HALF_EVEN 2 casas),
        //         crie PedidoResponse com ++sequenciaPedido, salve no cacheIdempotencia e retorne!
        return null;
    }
}

// --- Camada Controller + Exception Advice Integrado ---
class PedidoComercialController {
    private final PedidoComercialService service;

    public PedidoComercialController(PedidoComercialService service) {
        this.service = service;
    }

    public RespostaApi postPedido(CriarPedidoRequest req) {
        // TODO 5: Chame service.criarPedido(req) retornando RespostaApi.sucesso(201, response).
        // Capture e traduza:
        // - RequisicaoInvalidaException -> RespostaApi.erro(400, e.getMessage())
        // - RecursoInexistenteException -> RespostaApi.erro(404, e.getMessage())
        // - RegraDeDominioException     -> RespostaApi.erro(422, e.getMessage())
        return RespostaApi.erro(501, "TODO: implementar Controller e Service");
    }
}

public class Exercicio24 {
    static void check(boolean ok, String falha) {
        if (!ok) throw new AssertionError(falha);
    }

    public static void main(String[] args) {
        ProdutoComercialRepository produtoRepo = new ProdutoComercialRepository();
        produtoRepo.salvarInicial(new ProdutoEstoque("SKU-NOTE", "Notebook Pro", new BigDecimal("4000.00"), 5, 0L));

        PedidoComercialService service = new PedidoComercialService(produtoRepo);
        PedidoComercialController controller = new PedidoComercialController(service);

        try {
            // 1. Criacao valida com cupom VIP10 (2 * 4000.00 = 8000.00 - 10% = 7200.00)
            RespostaApi r1 = controller.postPedido(new CriarPedidoRequest("idem-100", "SKU-NOTE", 2, "VIP10"));
            check(r1.status() == 201 && r1.dados() != null, "Aceite 1 falhou: status=" + r1.status());
            check(r1.dados().valorFinal().compareTo(new BigDecimal("7200.00")) == 0, "Aceite 1 valor incorreto");
            System.out.println("Aceite 1 (Criacao c/ VIP10) -> " + r1.status() + " | Pedido #" + r1.dados().id()
                    + " | " + r1.dados().sku() + " x" + r1.dados().quantidade() + " | Total: R$ " + r1.dados().valorFinal());

            // 2. Retentativa com mesma Idempotency-Key nao pode descontar estoque pela 2a vez!
            RespostaApi r2 = controller.postPedido(new CriarPedidoRequest("idem-100", "SKU-NOTE", 2, "VIP10"));
            ProdutoEstoque aposRetry = produtoRepo.findBySku("SKU-NOTE").orElseThrow();
            check(r2.status() == 201 && r2.dados().id().equals(1L), "Aceite 2 idempotencia falhou");
            check(aposRetry.estoque() == 3 && aposRetry.versao() == 1L, "Aceite 2 alterou estoque indevidamente");
            System.out.println("Aceite 2 (Retry Idempotente)-> " + r2.status() + " | Pedido #" + r2.dados().id()
                    + " | Estoque preservado: " + aposRetry.estoque() + " (versao: " + aposRetry.versao() + ")");

            // 3. Requisicao invalida (400)
            RespostaApi r3 = controller.postPedido(new CriarPedidoRequest("idem-101", "SKU-NOTE", 0, null));
            check(r3.status() == 400, "Aceite 3 esperava 400");
            System.out.println("Aceite 3 (Quantidade <= 0)  -> " + r3.status() + " | " + r3.erroDetalhe());

            // 4. Produto nao encontrado (404)
            RespostaApi r4 = controller.postPedido(new CriarPedidoRequest("idem-102", "SKU-FANTASMA", 1, null));
            check(r4.status() == 404, "Aceite 4 esperava 404");
            System.out.println("Aceite 4 (SKU Inexistente)  -> " + r4.status() + " | " + r4.erroDetalhe());

            // 5. Estoque insuficiente (restam 3, pediu 10 -> 422)
            RespostaApi r5 = controller.postPedido(new CriarPedidoRequest("idem-103", "SKU-NOTE", 10, null));
            check(r5.status() == 422, "Aceite 5 esperava 422");
            System.out.println("Aceite 5 (Sem Estoque)      -> " + r5.status() + " | " + r5.erroDetalhe());

            System.out.println("PROJETO FINAL APROVADO: Todos os 5 testes de aceite passaram!");
        } catch (AssertionError e) {
            System.out.println("TESTE DE ACEITE PENDENTE: " + e.getMessage());
        }
    }
}

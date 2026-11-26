import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

class PedidoEntity {
    private final Long id;
    private final String clienteEmail;
    private final List<String> skus;
    private final BigDecimal valorTotal;
    private final String codigoAuditoriaInterno;

    public PedidoEntity(Long id, String clienteEmail, List<String> skus, BigDecimal valorTotal, String codigoAuditoriaInterno) {
        this.id = id;
        this.clienteEmail = clienteEmail;
        this.skus = new ArrayList<>(skus);
        this.valorTotal = valorTotal;
        this.codigoAuditoriaInterno = codigoAuditoriaInterno;
    }

    public Long getId() { return id; }
    public String getClienteEmail() { return clienteEmail; }
    public List<String> getSkus() { return skus; }
    public BigDecimal getValorTotal() { return valorTotal; }
    public String getCodigoAuditoriaInterno() { return codigoAuditoriaInterno; }
}

record CriarPedidoRequest(String clienteEmail, List<String> skus, BigDecimal valorTotal) {}

record PedidoResponse(Long id, String clienteEmail, int quantidadeItens, List<String> skus, BigDecimal valorTotal) {
    // TODO 1: Crie o construtor compacto 'public PedidoResponse { ... }' aplicando skus = List.copyOf(skus);
}

class PedidoMapper {
    public PedidoEntity toEntity(CriarPedidoRequest req, Long novoId) {
        // TODO 2: Converta CriarPedidoRequest em PedidoEntity normalizando email (trim + toLowerCase)
        // e definindo codigoAuditoriaInterno como "AUD-" + novoId.
        return null;
    }

    public PedidoResponse toResponse(PedidoEntity entity) {
        // TODO 3: Converta PedidoEntity em PedidoResponse calculando quantidadeItens = entity.getSkus().size().
        return null;
    }
}

public class Exercicio07 {
    public static void main(String[] args) {
        PedidoMapper mapper = new PedidoMapper();
        List<String> listaMutavelOrigem = new ArrayList<>(List.of("SKU-NOTE", "SKU-HUB"));

        CriarPedidoRequest req = new CriarPedidoRequest("  Carlos@Loja.com.br ", listaMutavelOrigem, new BigDecimal("4890.00"));
        PedidoEntity entity = mapper.toEntity(req, 100L);

        // Tentativa de mutar a lista original depois de criar o pedido
        listaMutavelOrigem.add("SKU-INVASOR");

        if (entity == null) {
            System.out.println("TODO: implementar PedidoMapper");
            return;
        }

        PedidoResponse response = mapper.toResponse(entity);
        System.out.println("Cliente normalizado: " + response.clienteEmail()
                + " | Itens: " + response.quantidadeItens()
                + " | SKUs: " + response.skus());
        System.out.println("Auditoria preservada na Entity: " + entity.getCodigoAuditoriaInterno());

        boolean imutavel = false;
        try {
            response.skus().add("SKU-ADULTERADO");
        } catch (UnsupportedOperationException e) {
            imutavel = true;
        }
        System.out.println("Lista do DTO protegida contra mutacao externa: " + imutavel);
    }
}

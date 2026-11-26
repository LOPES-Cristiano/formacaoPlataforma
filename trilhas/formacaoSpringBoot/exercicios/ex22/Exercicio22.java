import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

class ConflitoIdempotenciaException extends RuntimeException {
    public ConflitoIdempotenciaException(String msg) { super(msg); }
}

record ReciboPagamento(String transacaoId, String pedidoId, BigDecimal valor, boolean veioDoCacheIdempotente) {
    public String resumir() {
        return "transacao=" + transacaoId + " | pedido=" + pedidoId
                + " | valor=" + valor + " | cache=" + veioDoCacheIdempotente;
    }
}

record RegistroIdempotencia(String fingerprint, ReciboPagamento recibo) {}

class PagamentoIdempotenteService {
    private final Map<String, RegistroIdempotencia> historico = new HashMap<>();
    private int cobrancasExecutadasNoGateway = 0;

    public ReciboPagamento cobrar(String idempotencyKey, String pedidoId, BigDecimal valor) {
        // TODO 1: Se idempotencyKey for nula/isBlank -> IllegalArgumentException("Header Idempotency-Key obrigatorio")
        // TODO 2: Gere fingerprint = pedidoId + ":" + valor.toPlainString()
        // TODO 3: Se ja existir no 'historico':
        //         - fingerprint diferente -> ConflitoIdempotenciaException("Chave reutilizada com payload divergente")
        //         - fingerprint igual -> retorne o recibo original marcando veioDoCacheIdempotente = true (SEM cobrar novamente!)
        // TODO 4: Se for inedita, incremente ++cobrancasExecutadasNoGateway, gere "TX-" + cobrancasExecutadasNoGateway,
        //         salve no 'historico' e retorne com veioDoCacheIdempotente = false.
        cobrancasExecutadasNoGateway++;
        return new ReciboPagamento("TX-" + cobrancasExecutadasNoGateway, pedidoId, valor, false);
    }

    public int getCobrancasExecutadasNoGateway() {
        return cobrancasExecutadasNoGateway;
    }
}

public class Exercicio22 {
    public static void main(String[] args) {
        PagamentoIdempotenteService service = new PagamentoIdempotenteService();

        ReciboPagamento r1 = service.cobrar("idem-key-abc-001", "PED-77", new BigDecimal("150.00"));
        System.out.println("1a chamada     -> " + r1.resumir());

        // Simulacao de timeout no 4G: app envia exatamente o mesmo POST com a mesma Idempotency-Key
        ReciboPagamento r2 = service.cobrar("idem-key-abc-001", "PED-77", new BigDecimal("150.00"));
        System.out.println("Retry de rede  -> " + r2.resumir());

        // Tentativa invalida de reaproveitar a mesma chave para outro valor
        try {
            service.cobrar("idem-key-abc-001", "PED-77", new BigDecimal("999.00"));
        } catch (ConflitoIdempotenciaException e) {
            System.out.println("Reuso indevido -> 422 UNPROCESSABLE: " + e.getMessage());
        }

        System.out.println("Total de cobrancas reais disparadas no cartao: " + service.getCobrancasExecutadasNoGateway());
    }
}

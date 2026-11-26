import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;

class BancoContas {
    private final Map<String, BigDecimal> saldos = new HashMap<>();
    private final Set<String> bloqueadas = Set.of("Conta-Fraude");

    public void criarConta(String titular, BigDecimal saldoInicial) {
        saldos.put(titular, saldoInicial);
    }

    public BigDecimal saldo(String titular) {
        return saldos.get(titular);
    }

    public void debitar(String titular, BigDecimal valor) {
        BigDecimal atual = saldos.get(titular);
        if (atual == null || atual.compareTo(valor) < 0) {
            throw new IllegalStateException("Saldo insuficiente para " + titular);
        }
        saldos.put(titular, atual.subtract(valor));
    }

    public void creditar(String titular, BigDecimal valor) {
        if (bloqueadas.contains(titular)) {
            throw new IllegalStateException("Conta destino bloqueada: " + titular);
        }
        BigDecimal atual = saldos.getOrDefault(titular, BigDecimal.ZERO);
        saldos.put(titular, atual.add(valor));
    }

    public Map<String, BigDecimal> tirarSnapshot() {
        return new HashMap<>(saldos);
    }

    public void restaurarSnapshot(Map<String, BigDecimal> snapshot) {
        saldos.clear();
        saldos.putAll(snapshot);
    }
}

class GerenciadorTransacional {
    public void executarEmTransacao(BancoContas banco, Runnable operacao) {
        // TODO: Tire um snapshot antes de operacao.run().
        // Se ocorrer qualquer RuntimeException, restaure o snapshot no banco (ROLLBACK) e relance a excecao!
        operacao.run();
    }
}

class TransferenciaService {
    private final BancoContas banco;
    private final GerenciadorTransacional tx;

    public TransferenciaService(BancoContas banco, GerenciadorTransacional tx) {
        this.banco = banco;
        this.tx = tx;
    }

    public void transferir(String origem, String destino, BigDecimal valor) {
        tx.executarEmTransacao(banco, () -> {
            banco.debitar(origem, valor);
            banco.creditar(destino, valor);
        });
    }
}

public class Exercicio14 {
    public static void main(String[] args) {
        BancoContas banco = new BancoContas();
        banco.criarConta("Ana", new BigDecimal("1000.00"));
        banco.criarConta("Loja", new BigDecimal("500.00"));

        TransferenciaService service = new TransferenciaService(banco, new GerenciadorTransacional());

        service.transferir("Ana", "Loja", new BigDecimal("200.00"));
        System.out.println("Apos Pix valido (200.00): Ana=" + banco.saldo("Ana") + " | Loja=" + banco.saldo("Loja"));

        try {
            service.transferir("Ana", "Conta-Fraude", new BigDecimal("300.00"));
        } catch (RuntimeException e) {
            System.out.println("Falha capturada com Rollback: " + e.getMessage());
        }

        System.out.println("Saldos intactos apos falha: Ana=" + banco.saldo("Ana") + " | Loja=" + banco.saldo("Loja"));
    }
}

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

class RegraCupomException extends RuntimeException {
    public RegraCupomException(String msg) { super(msg); }
}

record CupomRegra(String codigo, BigDecimal percentual, BigDecimal valorMinimoPedido, int usosRestantes) {}

interface CupomRepositorio {
    void salvar(CupomRegra cupom);
    Optional<CupomRegra> buscarPorCodigo(String codigo);
}

// Classe de negocio sob teste (ja pronta — voce vai testa-la!)
class CupomService {
    private final CupomRepositorio repository;

    public CupomService(CupomRepositorio repository) {
        this.repository = repository;
    }

    public BigDecimal aplicarCupom(String codigo, BigDecimal valorPedido) {
        CupomRegra cupom = repository.buscarPorCodigo(codigo)
                .orElseThrow(() -> new RegraCupomException("Cupom inexistente"));
        if (cupom.usosRestantes() <= 0) {
            throw new RegraCupomException("Cupom esgotado");
        }
        if (valorPedido.compareTo(cupom.valorMinimoPedido()) < 0) {
            throw new RegraCupomException("Valor abaixo do minimo");
        }
        BigDecimal desconto = valorPedido.multiply(cupom.percentual()).setScale(2, RoundingMode.HALF_EVEN);
        repository.salvar(new CupomRegra(
                cupom.codigo(), cupom.percentual(), cupom.valorMinimoPedido(), cupom.usosRestantes() - 1));
        return valorPedido.subtract(desconto).setScale(2, RoundingMode.HALF_EVEN);
    }
}

class FakeCupomRepository implements CupomRepositorio {
    private final Map<String, CupomRegra> memoria = new HashMap<>();

    @Override
    public void salvar(CupomRegra cupom) {
        // TODO 1: Salve no mapa 'memoria' usando cupom.codigo().toUpperCase() como chave.
    }

    @Override
    public Optional<CupomRegra> buscarPorCodigo(String codigo) {
        // TODO 2: Busque no mapa 'memoria' (tratando codigo null) e retorne Optional.
        return Optional.empty();
    }
}

public class Exercicio21 {
    static void assertTrue(boolean condicao, String mensagemErro) {
        if (!condicao) {
            throw new AssertionError(mensagemErro);
        }
    }

    static void deveAplicarDescontoEDecrementarUso() {
        // TODO 3 (Arrange - Act - Assert):
        // - Arrange: instancie FakeCupomRepository, salve "VIP10" (0.10, minimo 100.00, 2 usos) e crie CupomService
        // - Act: aplique "VIP10" em um pedido de 250.00
        // - Assert: verifique liquido == 225.00 e usosRestantes == 1
        throw new AssertionError("TODO: implementar teste caminho feliz");
    }

    static void deveBloquearPedidoAbaixoDoValorMinimo() {
        // TODO 4 (Arrange - Act - Assert):
        // - Salve "MIN100" (0.15, minimo 100.00, 3 usos), tente aplicar em 80.00
        // - Verifique que RegraCupomException foi lancada e que usosRestantes continua 3!
        throw new AssertionError("TODO: implementar teste valor minimo");
    }

    static void deveBloquearCupomComUsosEsgotados() {
        // TODO 5 (Arrange - Act - Assert):
        // - Salve "ESGOTADO" (0.20, minimo 50.00, 0 usos), tente aplicar em 100.00
        // - Verifique que RegraCupomException foi lancada!
        throw new AssertionError("TODO: implementar teste cupom esgotado");
    }

    public static void main(String[] args) {
        int aprovados = 0;

        try {
            deveAplicarDescontoEDecrementarUso();
            System.out.println("[PASS] deveAplicarDescontoEDecrementarUso");
            aprovados++;

            deveBloquearPedidoAbaixoDoValorMinimo();
            System.out.println("[PASS] deveBloquearPedidoAbaixoDoValorMinimo");
            aprovados++;

            deveBloquearCupomComUsosEsgotados();
            System.out.println("[PASS] deveBloquearCupomComUsosEsgotados");
            aprovados++;

            System.out.println("Suite concluida: " + aprovados + "/3 testes unitarios passaram!");
        } catch (AssertionError e) {
            System.out.println("[FAIL] " + e.getMessage());
        }
    }
}

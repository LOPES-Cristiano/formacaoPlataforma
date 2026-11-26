import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

record ItemFatura(String descricao, BigDecimal precoUnitario, int quantidade) {}

record ResumoFatura(BigDecimal subtotal, BigDecimal desconto, BigDecimal imposto, BigDecimal totalFinal) {
    public String formatar() {
        return "Subtotal: R$ " + subtotal
                + " | Desconto: R$ " + desconto
                + " | Imposto: R$ " + imposto
                + " | Total: R$ " + totalFinal;
    }
}

class FaturamentoService {
    public ResumoFatura fecharFatura(List<ItemFatura> itens, BigDecimal percentualDesconto, BigDecimal aliquotaImposto) {
        // TODO 1: Calcule o subtotal somando (precoUnitario * quantidade) de todos os itens com escala 2 (HALF_EVEN).
        // TODO 2: Calcule desconto = (subtotal * percentualDesconto) com setScale(2, RoundingMode.HALF_EVEN).
        // TODO 3: Com baseTributavel = subtotal - desconto, calcule imposto = (baseTributavel * aliquotaImposto)
        // com setScale(2, RoundingMode.HALF_EVEN) e totalFinal = baseTributavel + imposto.
        return new ResumoFatura(BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO);
    }
}

public class Exercicio11 {
    public static void main(String[] args) {
        FaturamentoService service = new FaturamentoService();

        List<ItemFatura> itens = List.of(
                new ItemFatura("Assinatura Cloud", new BigDecimal("100.25"), 3),
                new ItemFatura("Add-on Storage", new BigDecimal("49.90"), 2)
        );

        ResumoFatura resumo = service.fecharFatura(itens, new BigDecimal("0.05"), new BigDecimal("0.10"));
        System.out.println(resumo.formatar());

        BigDecimal a = new BigDecimal("10.0");
        BigDecimal b = new BigDecimal("10.00");
        System.out.println("Comparacao segura (10.0 vs 10.00): equals=" + a.equals(b)
                + ", compareToZero=" + (a.compareTo(b) == 0));
    }
}

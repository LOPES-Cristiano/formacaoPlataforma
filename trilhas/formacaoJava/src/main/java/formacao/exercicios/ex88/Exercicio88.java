package formacao.exercicios.ex88;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

public class Exercicio88 {

    static final BigDecimal ZERO = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);

    record ItemCarrinho(String nome, BigDecimal precoUnitario, int quantidade) {
        public BigDecimal subtotal() {
            // TODO: Multiplique precoUnitario pela quantidade e ajuste escala (2, HALF_UP).
            return ZERO;
        }
    }

    interface RegraDesconto {
        BigDecimal calcularDesconto(BigDecimal subtotalBruto);
    }

    // TODO: Implemente SemDesconto, CupomPercentual e CashbackAcimaDe implementando RegraDesconto.

    static class Carrinho {
        private final List<ItemCarrinho> itens = new ArrayList<>();

        public void adicionar(ItemCarrinho item) {
            itens.add(item);
        }

        public BigDecimal subtotalBruto() {
            // TODO: Some item.subtotal() de todos os itens.
            return ZERO;
        }

        public String resumoCheckout(String titulo, RegraDesconto regra) {
            // TODO: Calcule bruto, desconto e final, retornando:
            // "[" + titulo + "] Desconto: R$ " + desconto + " | Total final: R$ " + totalFinal
            return titulo;
        }
    }

    public static void main(String[] args) {
        Carrinho carrinho = new Carrinho();
        carrinho.adicionar(new ItemCarrinho("Fone Bluetooth", new BigDecimal("199.90"), 2));
        carrinho.adicionar(new ItemCarrinho("Cabo USB-C", new BigDecimal("35.05"), 3));

        // TODO: Imprima o subtotal bruto e os 3 cenarios de checkout conforme o README.
        System.out.println("Itens no carrinho: " + 2 + " | Base: R$ " + carrinho.subtotalBruto());
    }
}

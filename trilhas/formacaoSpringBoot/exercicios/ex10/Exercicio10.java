import java.math.BigDecimal;

public class Exercicio10 {
    static BigDecimal calcularTotal(BigDecimal unitario, int qtd) {
        if (qtd <= 0) throw new IllegalArgumentException("Qtd inválida");
        return unitario.multiply(BigDecimal.valueOf(qtd));
    }

    public static void main(String[] args) {
        if (calcularTotal(new BigDecimal("50.00"), 3).compareTo(new BigDecimal("150.00")) != 0) {
            throw new AssertionError("Falha no cálculo");
        }
        boolean falhouQtdZero = false;
        try { calcularTotal(new BigDecimal("50.00"), 0); } catch (IllegalArgumentException e) { falhouQtdZero = true; }
        if (falhouQtdZero) {
            System.out.println("Todos os 2 testes passaram!");
        }
    }
}

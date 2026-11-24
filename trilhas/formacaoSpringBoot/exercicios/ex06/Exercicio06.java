import java.math.BigDecimal;
import java.math.RoundingMode;

public class Exercicio06 {
    public static void main(String[] args) {
        BigDecimal subtotal = new BigDecimal("149.90");
        BigDecimal fator = new BigDecimal("0.90");
        BigDecimal total = subtotal.multiply(fator).setScale(2, RoundingMode.HALF_UP);
        System.out.println("Total com 10% off: " + total);
    }
}

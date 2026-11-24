import java.math.BigDecimal;

public class Exercicio04 {
    static String validarProduto(String nome, BigDecimal preco) {
        if (nome == null || nome.isBlank()) return "ERRO: Nome obrigatório";
        if (preco == null || preco.compareTo(BigDecimal.ZERO) <= 0) return "ERRO: Preço deve ser maior que zero";
        return "VALIDO: " + nome;
    }

    public static void main(String[] args) {
        System.out.println(validarProduto("Headset", BigDecimal.ZERO));
        System.out.println(validarProduto("Headset", new BigDecimal("199.90")));
    }
}

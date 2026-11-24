import java.math.BigDecimal;

record ProdutoDTO(long id, String nome, BigDecimal preco) {}

public class Exercicio02 {
    public static void main(String[] args) {
        ProdutoDTO dto = new ProdutoDTO(1L, "Teclado", new BigDecimal("249.90"));
        System.out.println(dto);
    }
}

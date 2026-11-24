import java.util.List;

public class Exercicio09 {
    public static void main(String[] args) {
        List<String> produtos = List.of("Cabo", "Mouse", "Monitor", "Teclado", "Webcam");
        int page = 1, size = 2;
        int from = page * size;
        int to = Math.min(from + size, produtos.size());
        System.out.println("Pagina " + page + ": " + produtos.subList(from, to) + " (total=" + produtos.size() + ")");
    }
}

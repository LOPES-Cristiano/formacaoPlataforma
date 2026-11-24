import java.util.Map;

public class Exercicio03 {
    static final Map<Integer, String> BANCO = Map.of(1, "Mouse", 2, "Monitor");

    static String getProduto(int id) {
        if (!BANCO.containsKey(id)) return "404 NOT_FOUND - Produto não encontrado";
        return "200 OK - " + BANCO.get(id);
    }

    public static void main(String[] args) {
        System.out.println(getProduto(1));
        System.out.println(getProduto(99));
    }
}

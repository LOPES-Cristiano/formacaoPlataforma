import java.util.LinkedHashMap;
import java.util.Map;

record ProdutoDto(String sku, String nome, double preco) {}

record RespostaHttp(int status, String body, String location) {
    public String resumir() {
        return "status=" + status + " | location=" + location + " | body=" + body;
    }
}

class CatalogoRestController {
    private final Map<String, ProdutoDto> catalogo = new LinkedHashMap<>();

    public RespostaHttp postProduto(String sku, String nome, double preco) {
        // TODO 1: Aplique na ordem:
        // - sku ou nome nulo/isBlank -> 400 ("Dados obrigatorios ausentes", location null)
        // - preco <= 0 -> 422 ("Preco deve ser positivo", location null)
        // - catalogo ja contem sku -> 409 ("SKU ja cadastrado: " + sku, location null)
        // - sucesso -> salve no catalogo e retorne 201 ("Criado: " + sku, location "/api/produtos/" + sku)
        return new RespostaHttp(501, "TODO", null);
    }

    public RespostaHttp getProduto(String sku) {
        // TODO 2: Se existir, retorne 200 ("Encontrado: " + p.nome(), null); senao 404 ("Recurso nao encontrado: " + sku, null).
        return new RespostaHttp(501, "TODO", null);
    }

    public RespostaHttp deleteProduto(String sku) {
        // TODO 3: Se existir, remova e retorne 204 (body null, location null); senao 404 ("Recurso nao encontrado: " + sku, null).
        return new RespostaHttp(501, "TODO", null);
    }
}

public class Exercicio08 {
    public static void main(String[] args) {
        CatalogoRestController api = new CatalogoRestController();

        System.out.println("POST valido    -> " + api.postProduto("SKU-01", "Cadeira Ergonomica", 1290.00).resumir());
        System.out.println("GET existente  -> " + api.getProduto("SKU-01").resumir());
        System.out.println("POST sem nome  -> " + api.postProduto("SKU-02", "   ", 100.00).resumir());
        System.out.println("POST preco<=0  -> " + api.postProduto("SKU-03", "Mesa", -10.00).resumir());
        System.out.println("POST duplicado -> " + api.postProduto("SKU-01", "Outra Cadeira", 900.00).resumir());
        System.out.println("DELETE 1a vez  -> " + api.deleteProduto("SKU-01").resumir());
        System.out.println("DELETE 2a vez  -> " + api.deleteProduto("SKU-01").resumir());
    }
}

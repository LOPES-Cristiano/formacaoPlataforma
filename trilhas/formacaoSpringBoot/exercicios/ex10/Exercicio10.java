class ProdutoNaoEncontradoException extends RuntimeException {
    public ProdutoNaoEncontradoException(String msg) { super(msg); }
}

class EstoqueInsuficienteException extends RuntimeException {
    public EstoqueInsuficienteException(String msg) { super(msg); }
}

record ProblemDetail(int status, String title, String detail, String instance) {
    public String formatar() {
        return status + " | " + title + " | " + detail + " | path=" + instance;
    }
}

class GlobalExceptionAdvice {
    public ProblemDetail tratarExcecao(Exception ex, String path) {
        // TODO: Traduza cada excecao para ProblemDetail (RFC 7807):
        // - ProdutoNaoEncontradoException -> 404, "Recurso nao encontrado", ex.getMessage(), path
        // - EstoqueInsuficienteException  -> 422, "Regra de negocio violada", ex.getMessage(), path
        // - IllegalArgumentException      -> 400, "Requisicao invalida", ex.getMessage(), path
        // - Qualquer outra Exception      -> 500, "Erro interno do servidor", "Erro inesperado ao processar a requisicao.", path
        //   (ATENCAO: Nao exponha ex.getMessage() no erro 500!)
        return new ProblemDetail(500, "TODO", ex.getMessage(), path);
    }
}

public class Exercicio10 {
    public static void main(String[] args) {
        GlobalExceptionAdvice advice = new GlobalExceptionAdvice();

        ProblemDetail p1 = advice.tratarExcecao(
                new ProdutoNaoEncontradoException("Produto #999 inexistente"), "/api/produtos/999");
        ProblemDetail p2 = advice.tratarExcecao(
                new EstoqueInsuficienteException("Estoque disponivel (2) menor que solicitado (5)"), "/api/pedidos");
        ProblemDetail p3 = advice.tratarExcecao(
                new IllegalArgumentException("Quantidade deve ser maior que zero"), "/api/pedidos");
        ProblemDetail p4 = advice.tratarExcecao(
                new RuntimeException("Falha JDBC host=10.0.4.12 user=admin senha=super_secreta"), "/api/pagamentos");

        System.out.println(p1.formatar());
        System.out.println(p2.formatar());
        System.out.println(p3.formatar());
        System.out.println(p4.formatar());
        System.out.println("Segredo interno protegido no erro 500: " + !p4.detail().contains("super_secreta"));
    }
}

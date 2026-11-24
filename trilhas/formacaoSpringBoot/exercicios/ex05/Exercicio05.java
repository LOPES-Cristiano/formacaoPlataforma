class RegraNegocioException extends RuntimeException {
    final String codigo;
    RegraNegocioException(String codigo) { super(codigo); this.codigo = codigo; }
}

public class Exercicio05 {
    static String handle(Runnable acao) {
        try {
            acao.run();
            return "HTTP 200 -> {\"ok\":true}";
        } catch (RegraNegocioException ex) {
            return "HTTP 422 -> {\"erro\":\"" + ex.codigo + "\"}";
        }
    }

    public static void main(String[] args) {
        System.out.println(handle(() -> { throw new RegraNegocioException("ESTOQUE_INSUFICIENTE"); }));
    }
}

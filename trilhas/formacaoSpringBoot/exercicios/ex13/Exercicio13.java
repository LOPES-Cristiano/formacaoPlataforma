import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

class RecursoNaoEncontradoException extends RuntimeException {
    public RecursoNaoEncontradoException(String mensagem) {
        super(mensagem);
    }
}

class ConflitoDeRegraException extends RuntimeException {
    public ConflitoDeRegraException(String mensagem) {
        super(mensagem);
    }
}

record Assinatura(Long id, String plano, String status) {}

class AssinaturaService {
    private final Map<Long, Assinatura> banco = new HashMap<>();

    public void salvarInicial(Assinatura a) {
        banco.put(a.id(), a);
    }

    public Assinatura buscarObrigatoria(Long id) {
        // TODO 1: Use Optional.ofNullable(banco.get(id)).orElseThrow(...) lancando
        // RecursoNaoEncontradoException("Assinatura #" + id + " nao encontrada")
        return null;
    }

    public String cancelar(Long id) {
        // TODO 2: Busque via buscarObrigatoria(id). Se ja estiver "CANCELADA", lance
        // ConflitoDeRegraException("Assinatura #" + id + " ja esta cancelada").
        // Senao, atualize status para "CANCELADA" no banco e retorne "Assinatura #" + id + " cancelada com sucesso".
        return "TODO";
    }

    public String mudarPlano(Long id, String novoPlano) {
        // TODO 3: Busque via buscarObrigatoria(id). Se estiver "CANCELADA", lance
        // ConflitoDeRegraException("Nao e permitido alterar plano de assinatura cancelada").
        // Senao, atualize o plano mantendo status "ATIVA" e retorne "Plano da assinatura #" + id + " alterado para " + novoPlano.
        return "TODO";
    }
}

public class Exercicio13 {
    public static void main(String[] args) {
        AssinaturaService service = new AssinaturaService();
        service.salvarInicial(new Assinatura(10L, "PRO", "ATIVA"));

        System.out.println("Sucesso 1: " + service.mudarPlano(10L, "ENTERPRISE"));
        System.out.println("Sucesso 2: " + service.cancelar(10L));

        try {
            service.cancelar(10L);
        } catch (ConflitoDeRegraException e) {
            System.out.println("Conflito 1 (409): " + e.getMessage());
        }

        try {
            service.mudarPlano(10L, "BASIC");
        } catch (ConflitoDeRegraException e) {
            System.out.println("Conflito 2 (409): " + e.getMessage());
        }

        try {
            service.buscarObrigatoria(99L);
        } catch (RecursoNaoEncontradoException e) {
            System.out.println("Nao encontrado (404): " + e.getMessage());
        }
    }
}

import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

@Retention(RetentionPolicy.RUNTIME)
@interface Repositorio {}

@Retention(RetentionPolicy.RUNTIME)
@interface Servico {}

@Repositorio
class EstoqueRepository {
    public int consultarSaldoInicial(String sku) {
        return 10;
    }
}

@Servico
class EstoqueService {
    private final EstoqueRepository repository;

    public EstoqueService(EstoqueRepository repository) {
        this.repository = repository;
    }

    public String reservar(String sku, int quantidade) {
        int restante = repository.consultarSaldoInicial(sku) - quantidade;
        return "Reserva concluida para " + sku + " (restante: " + restante + ")";
    }
}

class RelatorioNaoRegistradoService {}

class MiniApplicationContext {
    private final Map<Class<?>, Object> beans = new HashMap<>();

    public <T> void registrarBean(Class<T> tipo, T instancia) {
        // TODO 1: Valide tipo e instancia com Objects.requireNonNull e salve no mapa 'beans'.
    }

    public <T> T obterBean(Class<T> tipo) {
        // TODO 2: Busque no mapa 'beans'. Se for null, lance:
        // new IllegalStateException("Bean nao encontrado para: " + tipo.getSimpleName())
        // Caso exista, retorne tipo.cast(bean).
        return null;
    }

    public int totalBeans() {
        return beans.size();
    }
}

public class Exercicio03 {
    public static void main(String[] args) {
        MiniApplicationContext context = new MiniApplicationContext();

        // TODO 3: Registre EstoqueRepository.class e depois EstoqueService.class
        // (resolvendo EstoqueRepository via context.obterBean).

        System.out.println("Total de beans registrados: " + context.totalBeans());

        EstoqueService s1 = context.obterBean(EstoqueService.class);
        EstoqueService s2 = context.obterBean(EstoqueService.class);
        if (s1 != null) {
            System.out.println("Mesma instancia Singleton: " + (s1 == s2));
            System.out.println(s1.reservar("SKU-TV55", 2));
        }

        try {
            context.obterBean(RelatorioNaoRegistradoService.class);
        } catch (IllegalStateException e) {
            System.out.println("Falha esperada: " + e.getMessage());
        }
    }
}

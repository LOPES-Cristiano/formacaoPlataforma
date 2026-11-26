import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

record Cupom(Long id, String codigo, int percentual) {}

class CupomRepository {
    private final Map<Long, Cupom> banco = new LinkedHashMap<>();
    private long sequenciaId = 0L;

    public Cupom save(Cupom cupom) {
        // TODO 1: Se cupom.id() == null, gere ++sequenciaId e instancie novo Cupom com esse ID.
        // Se cupom.id() != null, atualize a entrada daquele ID no mapa 'banco'. Retorne o Cupom salvo.
        return cupom;
    }

    public Optional<Cupom> findById(Long id) {
        // TODO 2: Retorne um Optional contendo a entidade do mapa (ou Optional.empty() se nao existir).
        return Optional.empty();
    }

    public boolean existsByCodigoIgnoreCase(String codigo) {
        // TODO 3: Retorne true se existir qualquer cupom no 'banco' cujo codigo seja igual (ignore case).
        return false;
    }

    public long count() {
        return banco.size();
    }
}

public class Exercicio12 {
    public static void main(String[] args) {
        CupomRepository repo = new CupomRepository();

        Cupom c1 = repo.save(new Cupom(null, "BEMVINDO10", 10));
        repo.save(new Cupom(null, "BLACK25", 25));
        System.out.println("Salvo #1: " + c1);

        Cupom c1Atualizado = repo.save(new Cupom(c1.id(), "BEMVINDO10", 15));
        System.out.println("Atualizado #1: " + c1Atualizado);
        System.out.println("Total de registros apos update: " + repo.count());

        String codigo2 = repo.findById(2L).map(Cupom::codigo).orElse("NAO_ENCONTRADO");
        String codigo99 = repo.findById(99L).map(Cupom::codigo).orElse("NAO_ENCONTRADO");
        System.out.println("Busca ID 2: " + codigo2);
        System.out.println("Busca ID 99: " + codigo99);

        System.out.println("Existe 'bemvindo10'? " + repo.existsByCodigoIgnoreCase("bemvindo10")
                + " | Existe 'NATAL50'? " + repo.existsByCodigoIgnoreCase("NATAL50"));
    }
}

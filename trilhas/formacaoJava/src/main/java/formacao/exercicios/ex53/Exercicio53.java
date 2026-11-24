package formacao.exercicios.ex53;

import java.util.Map;
import java.util.Optional;

public class Exercicio53 {

    public static Optional<String> buscarEmailPorUsuario(Map<String, String> base, String usuario) {
        // TODO: Retorne Optional.ofNullable(base.get(usuario))
        return Optional.empty();
    }

    public static void main(String[] args) {
        Map<String, String> usuarios = Map.of(
            "ana", "ANA@EMPRESA.COM",
            "carlos", "Carlos@Empresa.com"
        );

        // TODO: Busque "ana", normalize com .map(String::toLowerCase) e imprima.
        // TODO: Busque "pedro" e use .orElse("nao-cadastrado@exemplo.com").
        // TODO: Busque "carlos" e use .ifPresentOrElse(...) para exibir o resultado.
        System.out.println("Base inicializada com " + usuarios.size() + " registros.");
    }
}

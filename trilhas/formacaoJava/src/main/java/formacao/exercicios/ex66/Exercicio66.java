package formacao.exercicios.ex66;

import java.util.ArrayList;
import java.util.List;

public class Exercicio66 {

    public static void main(String[] args) {
        // PEGADINHA: List.of(...) cria uma lista IMUTAVEL!
        // TODO: Envolva List.of(...) com new ArrayList<>(...) para permitir alteracoes.
        List<String> filaDeploy = List.of("auth-service", "payment-api", "legacy-monolith");

        int iniciais = filaDeploy.size();
        System.out.println("Servicos iniciais: " + iniciais);

        // TODO: Apos tornar filaDeploy mutavel, descomente as 3 linhas abaixo:
        /*
        filaDeploy.remove("legacy-monolith");
        filaDeploy.add("notification-worker");
        filaDeploy.sort(null);
        */

        System.out.println("Lista atualizada e ordenada: " + filaDeploy);
        System.out.println("Contem legacy-monolith? " + filaDeploy.contains("legacy-monolith"));
    }
}

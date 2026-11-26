package formacao.exercicios.ex67;

import java.util.ArrayList;
import java.util.List;

public class Exercicio67 {

    public static void main(String[] args) {
        List<String> logs = new ArrayList<>(List.of(
            "OK:Login",
            "ERRO:Timeout",
            "OK:Checkout",
            "ERRO:Conexao",
            "ERRO:Permissao",
            "OK:Logout"
        ));

        int antes = logs.size();

        // PEGADINHA: Remover na lista durante um for-each lanca ConcurrentModificationException!
        /*
        for (String log : logs) {
            if (log.startsWith("ERRO:")) {
                logs.remove(log);
            }
        }
        */

        // TODO: Remova todos os logs que comecam com "ERRO:" de forma segura usando logs.removeIf(...).

        int removidos = antes - logs.size();
        System.out.println("Total antes da limpeza: " + antes);
        System.out.println("Removidos: " + removidos);
        System.out.println("Logs saudaveis restantes: " + logs);
    }
}

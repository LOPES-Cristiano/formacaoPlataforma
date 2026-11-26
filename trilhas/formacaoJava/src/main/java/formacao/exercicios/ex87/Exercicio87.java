package formacao.exercicios.ex87;

import java.util.List;

public class Exercicio87 {

    static String limparDigitos(String bruto) {
        if (bruto == null) return "";
        return bruto.replaceAll("\\D", "");
    }

    static boolean validarCpf(String bruto) {
        // TODO: Valide tamanho 11, bloqueie todos os digitos iguais e confira os 2 digitos verificadores.
        return false;
    }

    static String formatarCpf(String bruto) {
        // TODO: Receba os 11 digitos e devolva "XXX.XXX.XXX-XX".
        return limparDigitos(bruto);
    }

    public static void main(String[] args) {
        List<String> entradas = List.of(
            "529.982.247-25",
            "52998224799",
            "111.111.111-11",
            "12345"
        );

        // TODO: Para cada entrada, se validarCpf(e) for true imprima com " | Formatado: ...",
        // caso contrario imprima apenas " -> Valido: false".
        System.out.println("CPFs para validar: " + entradas.size());
    }
}

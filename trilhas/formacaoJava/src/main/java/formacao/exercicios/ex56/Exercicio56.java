package formacao.exercicios.ex56;

public class Exercicio56 {

    public static void main(String[] args) {
        int totalEtiquetas = 5;
        int geradas = 0;

        // PEGADINHA / CACA-BUG:
        // 1) O laco abaixo tem erro Off-by-One (comeca em 0 e vai ate <= 5, gerando 6 etiquetas com ITEM-0!).
        // 2) Concatena String com += dentro do loop (ruim para memoria) e deixa " | " sobrando no final!
        // TODO: Corrija a pegadinha usando StringBuilder, laco de 1 ate totalEtiquetas e separador sem sobras.
        String linhaBugada = "";
        for (int i = 0; i <= totalEtiquetas; i++) {
            linhaBugada += "ITEM-" + i + " | ";
            geradas++;
        }

        System.out.println("Total de etiquetas geradas: " + geradas);
        System.out.println("Linha formatada: " + linhaBugada);
        System.out.println("Tamanho do texto: " + linhaBugada.length());
    }
}

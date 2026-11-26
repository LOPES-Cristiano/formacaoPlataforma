package formacao.exercicios.ex11;

public class Exercicio11 {

    public static void main(String[] args) {
        int visualizacoesAtuais = 2_147_483_640;
        int novasVisualizacoes = 100;

        // BUG SILENCIOSO: a soma em 32 bits ultrapassa Integer.MAX_VALUE e vira negativa!
        int totalBugado = visualizacoesAtuais + novasVisualizacoes;
        System.out.println("Total bugado: " + totalBugado);

        // TODO: 1. Remova o print bugado acima e use Math.addExact(visualizacoesAtuais, novasVisualizacoes)
        //          dentro de um try / catch (ArithmeticException e) para imprimir:
        //          "Alerta: estouro de int detectado!"

        // TODO: 2. Calcule 'long totalCorreto' promovendo visualizacoesAtuais para (long) antes da soma
        //          e imprima: "Total seguro (long): " + totalCorreto
    }
}

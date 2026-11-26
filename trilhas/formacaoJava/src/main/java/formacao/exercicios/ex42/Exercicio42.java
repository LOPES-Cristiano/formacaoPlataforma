package formacao.exercicios.ex42;

import java.util.Locale;

public class Exercicio42 {

    public static void main(String[] args) {
        // TODO: 4. Instancie ProdutoCatalogo("Monitor 4K", 2000.00), aplique 15.0% de desconto e imprima o preco.
        //          Em seguida, tente aplicar 80.0% dentro de try / catch (IllegalArgumentException e),
        //          imprimindo "Bloqueio de invariante: " + e.getMessage() e o preco preservado (Locale.US)
    }
}

// TODO: 1. Crie ProdutoCatalogo com private final String nome, private double preco e Getters
// TODO: 2. Valide nome e preco no construtor lancando IllegalArgumentException se invalidos
// TODO: 3. Implemente aplicarDescontoPercentual(double percentual) validando limite maximo de 50.0%

package formacao.exercicios.ex51;

import java.util.List;

public class Exercicio51 {

    // TODO: Declare o record Produto(String nome, double preco, int estoque)
    // com construtor compacto validando preco >= 0 e estoque >= 0,
    // e o método valorTotalEmEstoque().

    public static void main(String[] args) {
        // TODO: Crie uma lista com 3 produtos (ex: Notebook, Mouse, Teclado).
        // TODO: Percorra a lista imprimindo cada produto e seu valor total em estoque.
        // TODO: Calcule e imprima o valor geral em estoque formatado com 2 casas decimais.
        List<String> exemplos = List.of("Notebook", "Mouse", "Teclado");
        System.out.println("Produtos planejados: " + exemplos);
    }
}

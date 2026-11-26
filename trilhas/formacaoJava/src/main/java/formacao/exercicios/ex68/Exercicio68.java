package formacao.exercicios.ex68;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class Exercicio68 {

    static class Produto {
        private final String codigo;
        private final String nome;
        private final double preco;
        private final int estoque;

        public Produto(String codigo, String nome, double preco, int estoque) {
            this.codigo = codigo;
            this.nome = nome;
            this.preco = preco;
            this.estoque = estoque;
        }

        public String getCodigo() { return codigo; }
        public String getNome() { return nome; }
        public double getPreco() { return preco; }
        public int getEstoque() { return estoque; }

        public double valorTotalEstoque() {
            return preco * estoque;
        }
    }

    static Produto buscarPorCodigo(List<Produto> catalogo, String codigo) {
        // TODO: Percorra o catalogo usando .equals() no codigo e retorne o Produto ou null.
        return null;
    }

    public static void main(String[] args) {
        List<Produto> catalogo = new ArrayList<>();

        // TODO 1: Cadastre P01, P02, P03 e P04 conforme o README.
        // TODO 2: Busque "P03" e "P99" e imprima o resultado de cada busca.
        // TODO 3: Monte uma List<String> com os nomes dos produtos com estoque < 5 e imprima.
        // TODO 4: Some valorTotalEstoque() de todos os produtos e imprima com Locale.US.

        System.out.println("Produtos cadastrados: " + catalogo.size());
    }
}

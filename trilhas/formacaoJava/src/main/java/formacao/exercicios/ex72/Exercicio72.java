package formacao.exercicios.ex72;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

public class Exercicio72 {

    static class ItemEstoque {
        private final String nome;
        private final String categoria;
        private final double preco;

        public ItemEstoque(String nome, String categoria, double preco) {
            this.nome = nome;
            this.categoria = categoria;
            this.preco = preco;
        }

        public String getNome() { return nome; }
        public String getCategoria() { return categoria; }
        public double getPreco() { return preco; }
    }

    public static void main(String[] args) {
        List<ItemEstoque> itens = List.of(
            new ItemEstoque("Notebook Pro", "Hardware", 4500.00),
            new ItemEstoque("Licenca IDE", "Software", 600.00),
            new ItemEstoque("SSD 1TB", "Hardware", 450.00),
            new ItemEstoque("Antivirus Corp", "Software", 250.00),
            new ItemEstoque("Cadeira Ergonomica", "Escritorio", 1200.00)
        );

        Map<String, List<ItemEstoque>> porCategoria = new LinkedHashMap<>();

        // TODO 1: Agrupe 'itens' em 'porCategoria' usando computeIfAbsent(..., k -> new ArrayList<>()).

        // TODO 2: Percorra porCategoria.entrySet(), some os precos de cada grupo e imprima com Locale.US.
        System.out.println("Itens aguardando agrupamento: " + itens.size() + " | Grupos: " + new ArrayList<>(porCategoria.keySet()).size());
    }
}

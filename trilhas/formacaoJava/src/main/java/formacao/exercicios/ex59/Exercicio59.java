package formacao.exercicios.ex59;

import java.util.LinkedHashMap;
import java.util.Map;

public class Exercicio59 {

    record Produto(String codigo, String nome, double preco) {}
    record ItemCarrinho(Produto produto, int quantidade) {
        double subtotal() {
            return produto.preco() * quantidade;
        }
    }

    static class Carrinho {
        private final Map<String, ItemCarrinho> itens = new LinkedHashMap<>();
        private double percentualDesconto = 0.0;

        public void adicionar(Produto produto, int quantidade) {
            // TODO: Se o produto já estiver no carrinho, some a quantidade; caso contrário, insira.
        }

        public void remover(String codigo) {
            // TODO: Remova o item do mapa pelo código.
        }

        public void aplicarCupom(String cupom) {
            // TODO: Se cupom for "DESC10", aplique 10% de desconto.
        }

        public double calcularTotal() {
            // TODO: Some os subtotais com Stream e aplique o percentualDesconto.
            return 0.0;
        }
    }

    public static void main(String[] args) {
        Carrinho carrinho = new Carrinho();
        // TODO: Adicione produtos, aplique cupom "DESC10" e imprima o resumo formatado.
        System.out.printf("Total inicial: R$ %.2f%n", carrinho.calcularTotal());
    }
}

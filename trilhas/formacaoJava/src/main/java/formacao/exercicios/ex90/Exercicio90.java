package formacao.exercicios.ex90;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class Exercicio90 {

    enum CategoriaFiscal {
        HARDWARE(new BigDecimal("0.12")),
        SERVICO(new BigDecimal("0.05")),
        LIVRO(new BigDecimal("0.00"));

        private final BigDecimal aliquota;

        CategoriaFiscal(BigDecimal aliquota) {
            this.aliquota = aliquota;
        }

        public BigDecimal calcularImposto(BigDecimal valorBruto) {
            // TODO: Multiplique valorBruto pela aliquota com setScale(2, RoundingMode.HALF_UP).
            return BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        }
    }

    static class EstoqueInsuficienteException extends RuntimeException {
        public EstoqueInsuficienteException(int disponivel, int solicitado) {
            super(String.format("Estoque insuficiente (disponivel: %d, solicitado: %d)", disponivel, solicitado));
        }
    }

    static class ProdutoErp {
        private final String sku;
        private final String nome;
        private final CategoriaFiscal categoria;
        private final BigDecimal preco;
        private int estoque;

        public ProdutoErp(String sku, String nome, CategoriaFiscal categoria, BigDecimal preco, int estoque) {
            this.sku = sku;
            this.nome = nome;
            this.categoria = categoria;
            this.preco = preco.setScale(2, RoundingMode.HALF_UP);
            this.estoque = estoque;
        }

        public void baixarEstoque(int quantidade) {
            // TODO: Valide quantidade <= 0 e quantidade > estoque (EstoqueInsuficienteException),
            // e subtraia do estoque quando valido.
        }

        public String getSku() { return sku; }
        public String getNome() { return nome; }
        public CategoriaFiscal getCategoria() { return categoria; }
        public BigDecimal getPreco() { return preco; }
        public int getEstoque() { return estoque; }
    }

    record VendaRealizada(
        String sku,
        String nomeProduto,
        CategoriaFiscal categoria,
        int quantidade,
        BigDecimal valorBruto,
        BigDecimal imposto
    ) {}

    static class MiniErp {
        private final Map<String, ProdutoErp> catalogo = new LinkedHashMap<>();
        private final List<VendaRealizada> vendas = new ArrayList<>();

        public void cadastrarProduto(ProdutoErp produto) {
            catalogo.put(produto.getSku(), produto);
        }

        public VendaRealizada registrarVenda(String sku, int quantidade) {
            // TODO: Busque o produto, baixe estoque, calcule valorBruto e imposto,
            // registre VendaRealizada em 'vendas' e retorne-a.
            return null;
        }

        public Map<String, ProdutoErp> getCatalogo() { return catalogo; }
        public List<VendaRealizada> getVendas() { return vendas; }
    }

    public static void main(String[] args) {
        MiniErp erp = new MiniErp();
        erp.cadastrarProduto(new ProdutoErp("SKU-01", "Servidor Mini", CategoriaFiscal.HARDWARE, new BigDecimal("4000.00"), 5));
        erp.cadastrarProduto(new ProdutoErp("SKU-02", "Consultoria Cloud", CategoriaFiscal.SERVICO, new BigDecimal("1500.00"), 10));
        erp.cadastrarProduto(new ProdutoErp("SKU-03", "Livro Java 25", CategoriaFiscal.LIVRO, new BigDecimal("120.00"), 20));

        // TODO: Processe as 4 tentativas de venda e imprima o Relatorio Executivo completo conforme o README.
        Comparator<VendaRealizada> cmp = Comparator.comparing(VendaRealizada::valorBruto);
        System.out.println("Mini-ERP pronto com " + erp.getCatalogo().size() + " SKUs (" + (cmp != null) + ").");
    }
}

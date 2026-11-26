import java.util.HashMap;
import java.util.Map;

class ConflitoVersaoException extends RuntimeException {
    public ConflitoVersaoException(String msg) { super(msg); }
}

record ItemEstoque(String sku, int quantidade, long versao) {}

class EstoqueRepository {
    private final Map<String, ItemEstoque> tabela = new HashMap<>();

    public void cargaInicial(ItemEstoque item) {
        tabela.put(item.sku(), item);
    }

    public ItemEstoque ler(String sku) {
        return tabela.get(sku);
    }

    public ItemEstoque salvarComControleVersao(ItemEstoque lidoPeloCliente, int novaQuantidade) {
        ItemEstoque atualNoBanco = tabela.get(lidoPeloCliente.sku());
        // BUG DE CONCORRENCIA: Sobrescreve o registro sem validar @Version nem incrementar a versao!
        // TODO: Verifique se atualNoBanco.versao() != lidoPeloCliente.versao().
        // Se divergir, lance ConflitoVersaoException("Conflito @Version em " + lidoPeloCliente.sku() + ": lido v" + lidoPeloCliente.versao() + ", atual v" + atualNoBanco.versao()).
        // Se bater, salve com (atualNoBanco.versao() + 1) e retorne o registro atualizado!
        ItemEstoque salvoSemProtecao = new ItemEstoque(lidoPeloCliente.sku(), novaQuantidade, lidoPeloCliente.versao());
        tabela.put(lidoPeloCliente.sku(), salvoSemProtecao);
        return salvoSemProtecao;
    }
}

public class Exercicio15 {
    static String finalizarCompra(String nomeCliente, ItemEstoque snapshotLido, EstoqueRepository repo) {
        try {
            if (snapshotLido.quantidade() < 1) {
                return nomeCliente + " -> Sem estoque";
            }
            ItemEstoque atualizado = repo.salvarComControleVersao(snapshotLido, snapshotLido.quantidade() - 1);
            return nomeCliente + " -> Compra aprovada! Estoque restante: "
                    + atualizado.quantidade() + " (nova versao: " + atualizado.versao() + ")";
        } catch (ConflitoVersaoException e) {
            return nomeCliente + " -> 409 CONFLICT: " + e.getMessage();
        }
    }

    public static void main(String[] args) {
        EstoqueRepository repo = new EstoqueRepository();
        repo.cargaInicial(new ItemEstoque("SKU-PS5", 1, 0L));

        // Duas requisicoes simultaneas leem a ultima unidade exatamente no mesmo instante (versao 0):
        ItemEstoque leituraCliente1 = repo.ler("SKU-PS5");
        ItemEstoque leituraCliente2 = repo.ler("SKU-PS5");

        System.out.println(finalizarCompra("Cliente 1", leituraCliente1, repo));
        System.out.println(finalizarCompra("Cliente 2", leituraCliente2, repo));
        System.out.println("Estado final no banco: " + repo.ler("SKU-PS5"));
    }
}

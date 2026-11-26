# Exercício 50 — Desafio POO — Mini-Domínio de E-Commerce Unindo os 4 Pilares

## 🎯 Objetivo
Consolidar os 50 exercícios de fundamentos e POO construindo um mini-domínio completo de E-Commerce com Abstração, Encapsulamento, Composição, Herança, Classe Abstrata, Interface e Polimorfismo.

## 📖 Conceito (Aprenda antes de codar)
Parabéns por chegar ao grande desafio integrador da base de Java 25! Aqui você verá como os **4 Pilares da POO** não são conceitos acadêmicos isolados, mas engrenagens que trabalham juntas em qualquer sistema comercial bem projetado:

1. **Abstração e Composição**: `PedidoEcommerce` compõe uma `List<ItemCarrinho>`, onde cada `ItemCarrinho` conhece seu preço unitário, quantidade e sabe calcular seu próprio subtotal.
2. **Encapsulamento e Invariantes**: nenhum atributo fica exposto; quantidades e preços inválidos são barrados no construtor com `IllegalArgumentException`.
3. **Herança + Classe Abstrata**: `PoliticaDesconto` define a estrutura base de descontos promocionais, especializada por `DescontoPercentualVip` e `SemDesconto`.
4. **Polimorfismo + Interface**: `GatewayPagamento` desacopla completamente o fechamento do pedido da operadora financeira (`GatewayPix`), permitindo fechar o pedido com qualquer combinação de regra de desconto e meio de pagamento!

Observe a harmonia da arquitetura orientada a objetos:

```java
interface ProcessadorCobranca {
    String cobrar(double totalLiquido);
}

abstract class RegraBonus {
    public abstract double abater(double bruto);
}

class FechamentoAssinatura {
    public String concluir(double bruto, RegraBonus bonus, ProcessadorCobranca cobranca) {
        double liquido = bruto - bonus.abater(bruto);
        return cobranca.cobrar(liquido); // Polimorfismo puro sem if/else acoplado!
    }
}
```

## 📝 O que fazer
1. Crie `class ItemCarrinho` encapsulada (`nome`, `precoUnitario`, `quantidade`), validando `precoUnitario > 0 && quantidade > 0` no construtor e expondo `double calcularSubtotal()`.
2. Crie `abstract class PoliticaDesconto` com `private final String descricao`, `getDescricao()` e `public abstract double calcularDesconto(double subtotal);`, e implemente a subclasse `DescontoPercentualVip extends PoliticaDesconto` (recebendo a descrição `"VIP 10%"` e percentual `10.0`, retornando `subtotal * (percentual / 100.0)`).
3. Crie `interface GatewayPagamento` com `String liquidar(double valorFinal)` e implemente `class GatewayPix implements GatewayPagamento` retornando `String.format(Locale.US, "PIX aprovado no valor de R$ %.2f", valorFinal)`.
4. Crie `class PedidoEcommerce` compondo `List<ItemCarrinho> itens = new ArrayList<>()`, com `adicionarItem(ItemCarrinho item)` e `fecharPedido(PoliticaDesconto politica, GatewayPagamento gateway)` que some os subtotais, aplique o desconto polimórfico e imprima as 4 linhas do recibo no `main` (para `"Notebook Pro"` `1x 4200.00` + `"Hub USB-C"` `2x 150.00`).

## 💡 Dica
Confira a matemática do pedido para validar sua lógica: `4200.00 + (2 * 150.00) = 4500.00` de subtotal bruto; com `VIP 10%` o desconto é `450.00`, resultando no líquido de `R$ 4050.00` liquidado via `GatewayPix`!

## ✅ Resultado esperado
```text
Itens distintos no pedido: 2
Subtotal bruto: R$ 4500.00
Desconto (VIP 10%): -R$ 450.00
Status: PIX aprovado no valor de R$ 4050.00
```

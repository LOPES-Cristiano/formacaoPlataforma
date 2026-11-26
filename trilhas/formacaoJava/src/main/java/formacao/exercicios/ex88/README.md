# Exercício 88 — Projeto Integrador 2 — Carrinho de Compras Polimórfico com `BigDecimal`

## 🎯 Objetivo
Construir um motor de checkout monetário exato com `BigDecimal`, `RoundingMode.HALF_UP`, `record` e estratégias polimórficas de desconto.

## 📖 Conceito (Aprenda antes de codar)
Lembra da famosa pegadinha de ponto flutuante onde `0.1 + 0.2` em `double` resulta em `0.30000000000000004`? Em cálculos científicos isso é aceitável, mas em **bancos, contabilidade e e-commerce**, 1 centavo de erro acumulado em milhares de vendas gera problemas fiscais graves! Por isso, valores monetários em Java profissional usam **`java.math.BigDecimal`**.

Três mandamentos sagrados do `BigDecimal`:
1. **Sempre construa a partir de `String`** (`new BigDecimal("199.90")` ou `BigDecimal.valueOf(...)`), **jamais** `new BigDecimal(199.90)` com `double` (que já carrega a imprecisão binária para dentro do objeto!).
2. **Imutabilidade e escala**: métodos como `.add()`, `.subtract()` e `.multiply()` devolvem um **novo** `BigDecimal`. Padronize centavos com `.setScale(2, RoundingMode.HALF_UP)`.
3. **Comparação com `compareTo`**: `new BigDecimal("10.0").equals(new BigDecimal("10.00"))` retorna `false` porque compara também a escala! Para comparar grandeza financeira (`>=`, `==`), use sempre `a.compareTo(b) >= 0` ou `a.compareTo(b) == 0`!

Neste projeto, aliaremos a precisão do `BigDecimal` ao **Polimorfismo por Interface** (`RegraDesconto`), permitindo trocar a política promocional do carrinho sem alterar uma linha sequer da classe `Carrinho`!

## 📝 O que fazer
1. Complete `ItemCarrinho` implementando `BigDecimal subtotal()` que multiplica `precoUnitario` por `BigDecimal.valueOf(quantidade)` com `.setScale(2, RoundingMode.HALF_UP)`.
2. Implemente as 3 estratégias de `RegraDesconto`: `SemDesconto` (retorna `0.00`), `CupomPercentual(BigDecimal taxa)` (retorna `bruto.multiply(taxa).setScale(2, RoundingMode.HALF_UP)`) e `CashbackAcimaDe(BigDecimal minimo, BigDecimal bonus)` (se `bruto.compareTo(minimo) >= 0`, retorna `bonus.setScale(2, RoundingMode.HALF_UP)`, senão `0.00`).
3. Na classe `Carrinho`, implemente `subtotalBruto()` somando os subtotais dos itens e `resumoCheckout(String nomeRegra, RegraDesconto regra)` calculando desconto e total líquido (`bruto.subtract(desconto)`).
4. No `main`, adicione `("Fone Bluetooth", "199.90", 2)` e `("Cabo USB-C", "35.05", 3)` ao carrinho, imprima o subtotal bruto e simule as 3 regras na ordem esperada.

## 💡 Dica
Como `BigDecimal.toString()` já usa ponto decimal fixo independente do sistema operacional quando a escala é `2` (`504.95`), concatenar `valor.setScale(2, RoundingMode.HALF_UP)` é sempre consistente e exato!

## ✅ Resultado esperado
```text
Subtotal bruto do carrinho: R$ 504.95
[Sem Desconto] Desconto: R$ 0.00 | Total final: R$ 504.95
[Cupom 10%] Desconto: R$ 50.50 | Total final: R$ 454.45
[Cashback >= 500] Desconto: R$ 75.00 | Total final: R$ 429.95
```

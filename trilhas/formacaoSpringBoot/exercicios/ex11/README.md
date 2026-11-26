# Exercício 11 — Precisão Financeira no Service com `BigDecimal` e `RoundingMode.HALF_EVEN`

## 🎯 Objetivo
Eliminar erros de ponto flutuante binário (`double`) em cálculos monetários aplicando `BigDecimal` com construtor `String`, imutabilidade e arredondamento bancário `RoundingMode.HALF_EVEN`.

## 📖 Conceito (Aprenda antes de codar)
Em Java (e qualquer linguagem IEEE 754), `0.1 + 0.2` em `double` resulta em `0.30000000000000004`. Em um e-commerce ou fintech que processa milhões de pedidos, alguns centavos de desvio geram rejeição de notas fiscais na SEFAZ e furos contábeis!

Em serviços **Spring Boot** financeiros, seguimos **4 leis inegociáveis do `BigDecimal`**:

1. **Nunca use `new BigDecimal(0.1)` (double):** use sempre `new BigDecimal("0.10")` (`String`) ou `BigDecimal.valueOf(long)`.
2. **Imutabilidade:** `subtotal.add(valor)` **não altera** `subtotal`; você deve reatribuir: `subtotal = subtotal.add(valor)`.
3. **Arredondamento explícito:** defina escala e modo com `.setScale(2, RoundingMode.HALF_EVEN)` (arredondamento bancário ABNT — empates em `5` vão para o dígito par mais próximo, evitando viés estatístico acumulado).
4. **Comparação com `compareTo`:** `new BigDecimal("10.0").equals(new BigDecimal("10.00"))` retorna `false` (escalas diferentes!), enquanto `compareTo` retorna `0` (valores matematicamente iguais).

```java
// Em uma @Entity JPA no Spring Boot:
@Column(nullable = false, precision = 19, scale = 2)
private BigDecimal valorTotal;
```

## 📝 O que fazer
1. Em `FaturamentoService.fecharFatura(...)`, some o subtotal iterando pelos `ItemFatura`: para cada item, multiplique `item.precoUnitario().multiply(BigDecimal.valueOf(item.quantidade()))`, some ao acumulador e finalize `subtotal = subtotal.setScale(2, RoundingMode.HALF_EVEN)`.
2. Calcule `desconto = subtotal.multiply(percentualDesconto).setScale(2, RoundingMode.HALF_EVEN)` e `baseTributavel = subtotal.subtract(desconto)`.
3. Calcule `imposto = baseTributavel.multiply(aliquotaImposto).setScale(2, RoundingMode.HALF_EVEN)` e `totalFinal = baseTributavel.add(imposto).setScale(2, RoundingMode.HALF_EVEN)`, retornando o `ResumoFatura(subtotal, desconto, imposto, totalFinal)`.

## 💡 Dica
Nunca chame `a.divide(b)` em `BigDecimal` sem informar escala e `RoundingMode` (ex.: `a.divide(b, 2, RoundingMode.HALF_EVEN)`), pois dízimas periódicas como `10 / 3` lançam `ArithmeticException: Non-terminating decimal expansion` em tempo de execução! **Erro clássico de produção em Spring Boot:** mapear preços como `Double` nos DTOs JSON — a imprecisão já entra antes mesmo de chegar ao `@Service`.

## ✅ Resultado esperado
```text
Subtotal: R$ 400.55 | Desconto: R$ 20.03 | Imposto: R$ 38.05 | Total: R$ 418.57
Comparacao segura (10.0 vs 10.00): equals=false, compareToZero=true
```

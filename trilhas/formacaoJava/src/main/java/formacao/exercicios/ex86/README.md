# Exercício 86 — `sealed interface` + `record` + *Switch Pattern Matching* (Java 25)

## 🎯 Objetivo
Aplicar Programação Orientada a Dados (DOP) do Java 25 combinando hierarquias seladas (`sealed interface`), desestruturação de `record` e guardas `when` em expressões `switch` exaustivas.

## 📖 Conceito (Aprenda antes de codar)
Bem-vindo ao recurso que simboliza a era moderna do **Java 25**: a **Programação Orientada a Dados (*Data-Oriented Programming*)**! No Módulo 4 vimos polimorfismo clássico (onde classes espalhadas implementam uma interface aberta). Mas quando um conjunto de variantes do domínio é **fechado e conhecido** (como meios de pagamento: Pix, Cartão ou Boleto), podemos **selar a hierarquia** com **`sealed interface ... permits ...`**!

A mágica acontece quando unimos `sealed interface` + `record` + **`switch` com *Record Pattern Matching* e cláusula `when`**:
1. **Exaustividade garantida em compilação**: o compilador do Java 25 conhece todas as implementações permitidas no `permits` e **dispensa o `default:`**! Se alguém criar um novo meio de pagamento amanhã, o compilador aponta exatamente quais `switch` precisam ser atualizados.
2. **Desestruturação direta (*Record Patterns*)**: você extrai os campos do `record` direto no `case` (`case PagamentoPix(String chave, double valor) -> ...`) sem fazer cast manual!
3. **Guardas refinadas (`when`)**: diferencia subcasos elegantes como cartão parcelado (`when parcelas > 1`) vs cartão à vista (`1x`)!

```java
sealed interface Evento permits Pix, Boleto {}
record Pix(String chave, double valor) implements Evento {}
record Boleto(String linha, double valor) implements Evento {}

static double tarifa(Evento ev) {
    return switch (ev) {
        case Pix(String chave, double v) -> 0.0;
        case Boleto(String linha, double v) when v >= 1000.0 -> 0.0;
        case Boleto(String linha, double v) -> 3.50;
    }; // Sem default: 100% exaustivo e verificado pelo compilador!
}
```

## 📝 O que fazer
1. Mantenha a `sealed interface EventoPagamento permits PagamentoPix, PagamentoCartao, PagamentoBoleto` e seus 3 `record` implementadores em `Exercicio86`.
2. Implemente `static String processarLiquidacao(EventoPagamento evento)` usando uma expressão `switch (evento)` **sem `default`**, desestruturando os `record` e aplicando estas taxas: `PagamentoPix` -> taxa `0.00`; `PagamentoCartao` com `when parcelas > 1` -> taxa de `5%` (`valor * 0.05`); `PagamentoCartao` (1x à vista) -> taxa de `2%` (`valor * 0.02`); `PagamentoBoleto` -> taxa fixa `3.50`.
3. Para cada caso, retorne a String formatada com `Locale.US` contendo o tipo/detalhe, a taxa e o valor líquido (`valor - taxa`) exatamente como no resultado esperado.
4. No `main`, processe a lista dos 4 eventos de teste e imprima o resultado de cada liquidação.

## 💡 Dica
No `switch` com guardas `when`, coloque sempre o caso mais específico (`case PagamentoCartao(...) when parcelas > 1`) **acima** do caso geral (`case PagamentoCartao(...)`), caso contrário o padrão geral dominaria o específico e o compilador avisaria *dominated pattern*!

## ✅ Resultado esperado
```text
PIX [financeiro@loja.com] -> Taxa: R$ 0.00 | Liquido: R$ 500.00
CARTAO 1x [VISA] -> Taxa: R$ 20.00 | Liquido: R$ 980.00
CARTAO PARCELADO 6x [MASTER] -> Taxa: R$ 50.00 | Liquido: R$ 950.00
BOLETO [final 8899] -> Taxa: R$ 3.50 | Liquido: R$ 246.50
```

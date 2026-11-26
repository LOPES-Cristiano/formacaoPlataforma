# Exercício 06 — Constantes Imutáveis com final e Inferência Local com var

## 🎯 Objetivo
Proteger valores que não devem mudar durante a execução com o modificador `final` e usar inferência estática de tipos locais com `var` no Java moderno.

## 📖 Conceito (Aprenda antes de codar)
Em sistemas reais, variáveis que mudam o tempo todo são fontes frequentes de bugs: alguém reaproveita uma variável no meio de um método ou sobrescreve uma taxa de imposto sem querer. Quando marcamos uma variável com a palavra-chave `final`, o compilador garante que ela **só pode receber valor uma única vez**. Qualquer tentativa posterior de reatribuição falha imediatamente na compilação. Por convenção universal no Java, constantes fixas usam o estilo `UPPER_SNAKE_CASE` (letras maiúsculas separadas por `_`, como `TAXA_ENTREGA`).

Outra ferramenta importante do Java moderno (introduzida no Java 10 e idiomática no Java 25) é a palavra reservada `var` para variáveis locais dentro de métodos. Quando você escreve `var quantidade = 4;`, o compilador analisa o lado direito (`4`) e deduz em tempo de compilação que `quantidade` é um `int`.

Cuidado com um mito muito comum: **`var` NÃO transforma o Java em linguagem dinamicamente tipada**! Uma vez que `var quantidade = 4;` foi inferido como `int`, tentar fazer `quantidade = "quatro";` na linha de baixo causa erro de compilação exatamente igual a `int quantidade = 4;`. Além disso, `var` só funciona em variáveis locais inicializadas na mesma linha (não pode ser usado sem valor inicial, nem em parâmetros ou atributos de classe):

```java
public class ConfiguracaoCheckout {
    public static void main(String[] args) {
        final int MAX_PARCELAS = 6;
        final var MOEDA_PADRAO = "BRL"; // final + var tambem funciona!
        var valorParcela = 49.90;       // Inferido estaticamente como double

        System.out.println("Moeda: " + MOEDA_PADRAO + " | Max parcelas: " + MAX_PARCELAS);
        System.out.println("Primeira parcela: " + valorParcela);
    }
}
```

## 📝 O que fazer
1. Declare as constantes `final int LIMITE_TENTATIVAS = 3;` e `final double TAXA_ENTREGA = 12.50;`.
2. Use `var` para declarar `nomeRestaurante = "Sabor & Codigo"`, `quantidadeItens = 4` e `subtotal = 87.50`.
3. Calcule `var totalPedido = subtotal + TAXA_ENTREGA;`.
4. Imprima o resumo de checkout seguindo exatamente as três linhas do resultado esperado.

## 💡 Dica
Use `var` quando o tipo já está óbvio no lado direito da atribuição, mas evite quando ele esconder informação importante (por exemplo, `var codigo = 10` infere `int`, nunca `byte` ou `long` sem sufixo). E nunca tente declarar `var x;` sem atribuir valor na hora — o compilador não teria pista nenhuma para deduzir o tipo!

## ✅ Resultado esperado
```text
Restaurante: Sabor & Codigo
Itens: 4 | Limite de tentativas: 3
Total com entrega: 100.0
```

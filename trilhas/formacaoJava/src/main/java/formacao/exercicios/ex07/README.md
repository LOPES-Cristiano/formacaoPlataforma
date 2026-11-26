# Exercício 07 — Operadores Aritméticos (+, -, *, /, %) e Precedência

## 🎯 Objetivo
Combinar adição, subtração, multiplicação, quociente inteiro (`/`) e resto da divisão (`%`) respeitando a precedência matemática e o uso de parênteses.

## 📖 Conceito (Aprenda antes de codar)
Os cinco operadores aritméticos fundamentais do Java são `+` (soma), `-` (subtração), `*` (multiplicação), `/` (divisão) e `%` (**módulo**, ou resto da divisão). Na ordem de precedência, `*`, `/` e `%` possuem prioridade mais alta e são resolvidos antes de `+` e `-` (da esquerda para a direita quando empatam). Parênteses `()` têm precedência máxima: usá-los não só altera a ordem quando necessário, como deixa a fórmula muito mais legível para outros desenvolvedores.

O operador `%` costuma parecer abstrato na escola, mas na programação é um verdadeiro canivete suíço! Quando dividimos `195` minutos por `60` usando inteiros, `195 / 60` entrega quantas horas inteiras cabem ali (`3`), enquanto `195 % 60` entrega exatamente os minutos que **sobraram** (`15`), pois `3 * 60 = 180` e `195 - 180 = 15`.

Essa dupla `/` e `%` é usada o tempo todo para converter segundos em relógios `HH:MM:SS`, distribuir registros em páginas, verificar se um número é múltiplo de outro (`numero % 2 == 0`) e calcular dígitos verificadores de CPF e boletos:

```java
public class ConversorSegundos {
    public static void main(String[] args) {
        int totalSegundos = 135;
        int minutos = totalSegundos / 60;          // 2 minutos inteiros
        int segundosRestantes = totalSegundos % 60; // Sobram 15 segundos

        int precoBase = 50;
        int comAcrecimo = (precoBase + 10) * 2;    // Parenteses forcam a soma antes da multiplicacao: 120

        System.out.println("Tempo: " + minutos + "m " + segundosRestantes + "s");
        System.out.println("Total: " + comAcrecimo);
    }
}
```

## 📝 O que fazer
1. A partir de `duracaoTotalMinutos = 195`, calcule `int horas = duracaoTotalMinutos / 60;` e `int minutosRestantes = duracaoTotalMinutos % 60;`.
2. A partir de `precoUnitario = 40`, `quantidade = 3` e `cupomDesconto = 15`, calcule `int valorFinal = (precoUnitario * quantidade) - cupomDesconto;`.
3. Imprima a duração formatada como `Duracao: 3h 15min` e o valor final como `Valor final: R$ 105`.

## 💡 Dica
Sempre que misturar somas/subtrações com multiplicações ou divisões em regras de negócio (como descontos sobre o unitário vs sobre o total), explicite sua intenção com parênteses `()`: `(precoUnitario - desconto) * quantidade` dá um resultado completamente diferente de `(precoUnitario * quantidade) - desconto`!

## ✅ Resultado esperado
```text
Duracao: 3h 15min
Valor final: R$ 105
```

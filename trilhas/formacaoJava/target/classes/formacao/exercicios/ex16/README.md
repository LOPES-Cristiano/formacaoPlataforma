# Exercício 16 — Métodos Utilitários dos Wrappers (MAX_VALUE, Integer.compare, Character.isDigit)

## 🎯 Objetivo
Explorar constantes de limites numéricos e métodos estáticos utilitários das classes Wrapper para inspecionar caracteres e comparar inteiros com segurança.

## 📖 Conceito (Aprenda antes de codar)
Além de empacotar valores na Heap, as classes Wrapper funcionam como verdadeiras caixas de ferramentas cheias de constantes e métodos `static` prontos para uso — mesmo quando suas variáveis de trabalho são tipos primitivos! Por exemplo, em vez de decorar que um `byte` vai de `-128` a `127` ou que um `int` termina em `2147483647`, basta consultar `Byte.MIN_VALUE`, `Byte.MAX_VALUE` e `Integer.MAX_VALUE`.

Outro destaque profissional é `Integer.compare(x, y)` (também presente em `Long.compare` e `Double.compare`): ele devolve um número negativo (`-1`) se `x < y`, `0` se `x == y`, ou positivo (`1`) se `x > y`. Em algoritmos de ordenação, muitos iniciantes tentam fazer `return x - y;` e criam bugs graves de *Integer Overflow* quando `x` é negativo grande! `Integer.compare(x, y)` nunca sofre overflow.

Já a classe `Character` brilha na validação de textos caractere por caractere: `Character.isDigit(c)` verifica se `c` é um dígito numérico, `Character.isLetter(c)` verifica se é uma letra (inclusive letras acentuadas do português!), e `Character.toUpperCase(c)` converte um `char` para maiúsculo:

```java
public class ValidadorPlaca {
    public static void main(String[] args) {
        char primeiro = 'B';
        char quarto = '4';

        System.out.println("Maximo short: " + Short.MAX_VALUE);
        System.out.println("'B' e letra? " + Character.isLetter(primeiro));
        System.out.println("'4' e digito? " + Character.isDigit(quarto));
        System.out.println("Comparacao (10 vs 20): " + Integer.compare(10, 20)); // -1
    }
}
```

## 📝 O que fazer
1. Imprima os limites máximos de `Byte` e `Integer` no formato `Limites maximos: byte=127 | int=2147483647` usando `Byte.MAX_VALUE` e `Integer.MAX_VALUE`.
2. Compare `int prioridadeA = 50` e `int prioridadeB = 10` usando `Integer.compare(prioridadeA, prioridadeB)` e imprima o resultado.
3. Dado `char simbolo1 = '9'` e `char simbolo2 = 'k'`, verifique `Character.isDigit(simbolo1)` e `Character.toUpperCase(simbolo2)` imprimindo conforme o resultado esperado.

## 💡 Dica
Nunca escreva números mágicos como `2147483647` no meio do código quando quiser inicializar uma busca de menor valor: use `int menor = Integer.MAX_VALUE;`. Assim o código fica autoexplicativo e livre de erros de digitação!

## ✅ Resultado esperado
```text
Limites maximos: byte=127 | int=2147483647
Comparacao de prioridade: 1
'9' eh digito? true | 'k' maiusculo: K
```

# Exercício 63 — Pegadinha #11 (Caça-Bug) — `ArrayIndexOutOfBoundsException` e `Arrays.toString()`

## 🎯 Objetivo
Diagnosticar e corrigir dois erros clássicos de arrays em Java: estourar o índice máximo com `<= array.length` (`ArrayIndexOutOfBoundsException`) e imprimir a referência bruta `[I@...` em vez do conteúdo.

## 📖 Conceito (Aprenda antes de codar)
Bem-vindo à **Pegadinha #11**! Todo desenvolvedor Java já tomou estes dois sustos ao trabalhar com arrays:

**1. `ArrayIndexOutOfBoundsException`**: Em C/C++, ler além do fim de um array invade memória vizinha silenciosamente; no Java, a JVM protege a memória verificando os limites em todo acesso `array[i]`. Como os índices válidos de um array de tamanho `4` são `0, 1, 2, 3`, escrever `for (int i = 0; i <= codigos.length; i++)` tenta acessar `codigos[4]` na última volta e aborta o programa na hora com `ArrayIndexOutOfBoundsException: Index 4 out of bounds for length 4`! A condição correta é sempre **estritamente menor**: `i < codigos.length`.

**2. Imprimir `[I@...`**: Arrays em Java são objetos especiais na memória Heap, mas **não sobrescrevem o método `toString()`** herdado de `Object` (que você viu no Módulo 4). Por isso, `System.out.println(codigos)` imprime algo como `[I@6d06d69c` (`[` significa array unidimensional, `I` significa `int`, seguido do hash hexadecimal). Para formatar os valores de forma legível, usamos `java.util.Arrays.toString(codigos)`!

```java
int[] v = {10, 20, 30};
System.out.println(v);                  // Errado: [I@7ad041f3
System.out.println(Arrays.toString(v)); // Certo:  [10, 20, 30]
```

## 📝 O que fazer
1. Inspecione `Exercicio63.java`: repare que ele imprime a referência bruta do array (`[I@...`) e possui o laço bugado com `i <= codigos.length` comentado logo abaixo para você corrigir.
2. Imprima primeiro `"Codigos originais: " + Arrays.toString(codigos)` antes de alterar os elementos.
3. Descomente e corrija o laço `for` trocando `<=` por `<` para dobrar cada elemento (`codigos[i] *= 2`) e acumular a `somaFinal` dos novos valores sem lançar `ArrayIndexOutOfBoundsException`.
4. Imprima os códigos dobrados com `Arrays.toString(codigos)` e a `somaFinal`.

## 💡 Dica
Para matrizes bidimensionais (`int[][]`), `Arrays.toString` mostraria referências internas `[[I@..., [I@...]`; nesse caso, a classe utilitária oferece `Arrays.deepToString(matriz)`!

## ✅ Resultado esperado
```text
Codigos originais: [101, 202, 303, 404]
Codigos dobrados: [202, 404, 606, 808]
Soma final: 2020
```

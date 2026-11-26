# Exercício 57 — Laços Aninhados — Coordenadas, Matrizes Visuais e Combinações

## 🎯 Objetivo
Compreender a mecânica de laços aninhados (`for` dentro de `for`) para percorrer grades bidimensionais, desenhar padrões triangulares e enumerar combinações.

## 📖 Conceito (Aprenda antes de codar)
Quando colocamos um laço dentro de outro, criamos **laços aninhados**. Pense nos ponteiros de um relógio: para cada **1 avanço** do ponteiro das horas (laço externo), o ponteiro dos minutos (laço interno) percorre **todas as suas voltas do começo ao fim**. Assim, um laço externo de `3` linhas contendo um laço interno de `3` colunas executará o miolo `3 * 3 = 9` vezes!

Além de percorrer grades retangulares fixas (como tabuleiros, planilhas e pixels de imagem), o limite do laço interno pode depender da variável do laço externo (por exemplo, `coluna <= linha`), produzindo estruturas triangulares. Também usamos laços aninhados para gerar o **produto cartesiano** (todas as combinações possíveis entre dois conjuntos, como o lançamento simultâneo de dois dados).

```java
for (int linha = 1; linha <= 2; linha++) {
    for (int coluna = 1; coluna <= 3; coluna++) {
        System.out.print("(" + linha + "," + coluna + ") ");
    }
    System.out.println(); // Quebra de linha ao terminar todas as colunas daquela linha!
}
// Saída:
// (1,1) (1,2) (1,3) 
// (2,1) (2,2) (2,3) 
```

## 📝 O que fazer
1. Imprima `"=== Grade de Coordenadas 3x3 ==="` e use dois laços `for` (`linha` de `1` a `3`, `coluna` de `1` a `3`) para imprimir cada linha no formato `"(1,1) (1,2) (1,3)"` (sem espaço sobrando no final de cada linha).
2. Imprima `"=== Triangulo Retangulo (altura 4) ==="` e use laços aninhados (`linha` de `1` a `4`, `coluna` de `1` até `linha`) imprimindo o caractere `'#'` para formar um triângulo de 1 a 4 blocos.
3. Use dois laços aninhados (`dado1` de `1` a `6` e `dado2` de `1` a `6`) para contar quantas combinações possuem `dado1 + dado2 == 7`, e imprima `"Pares de dados com soma 7: " + paresSoma7`.

## 💡 Dica
No laço da grade 3x3, lembre-se de chamar `System.out.println()` **fora** do `for` das colunas, mas **dentro** do `for` das linhas, para pular para a linha de baixo no momento exato.

## ✅ Resultado esperado
```text
=== Grade de Coordenadas 3x3 ===
(1,1) (1,2) (1,3)
(2,1) (2,2) (2,3)
(3,1) (3,2) (3,3)
=== Triangulo Retangulo (altura 4) ===
#
##
###
####
Pares de dados com soma 7: 6
```

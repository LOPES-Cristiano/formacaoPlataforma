# Exercício 64 — Matrizes Bidimensionais (`int[][]`) e Soma de Linhas/Diagonal

## 🎯 Objetivo
Percorrer matrizes bidimensionais (`int[][]`), calculando totais por linha e extraindo a diagonal principal e a diagonal secundária sem laços desnecessários.

## 📖 Conceito (Aprenda antes de codar)
Uma matriz bidimensional em Java (`int[][]`) é literalmente um **array onde cada posição aponta para outro array** (as linhas e colunas de uma tabela ou planilha). Em `matriz[linha][coluna]`, o primeiro colchete escolhe a linha (`0` até `matriz.length - 1`) e o segundo escolhe a coluna dentro daquela linha (`0` até `matriz[linha].length - 1`).

Quando a matriz é **quadrada** ($N \times N$, mesmo número de linhas e colunas), duas linhas imaginárias cruzam a tabela e são clássicas em algoritmos:
- **Diagonal principal** (canto superior esquerdo ao inferior direito): posições onde `linha == coluna`, isto é, `matriz[i][i]`.
- **Diagonal secundária** (canto superior direito ao inferior esquerdo): posições onde `coluna == n - 1 - i`, isto é, `matriz[i][n - 1 - i]`.

```java
int n = matriz.length;
int somaPrincipal = 0;
int somaSecundaria = 0;

// Ambas as diagonais podem ser somadas em UM ÚNICO laço simples O(n)!
for (int i = 0; i < n; i++) {
    somaPrincipal += matriz[i][i];
    somaSecundaria += matriz[i][n - 1 - i];
}
```

## 📝 O que fazer
1. Utilize a matriz `3x3` já declarada em `Exercicio64`: `{{10, 20, 30}, {40, 50, 60}, {70, 80, 95}}`.
2. Usando laços aninhados, calcule a soma de cada linha individualmente (lembre-se de declarar/zerar `int somaLinha = 0` no início de cada volta da linha!) e imprima `"Soma da linha " + i + ": " + somaLinha`.
3. Calcule a soma da diagonal principal (`matriz[i][i]`) e a soma da diagonal secundária (`matriz[i][n - 1 - i]`).
4. Imprima os dois totais das diagonais exatamente no formato esperado.

## 💡 Dica
Preste muita atenção onde declara `int somaLinha = 0`: ela deve nascer **dentro** do `for` das linhas e **fora** do `for` das colunas, para acumular apenas os elementos daquela linha e zerar ao passar para a próxima!

## ✅ Resultado esperado
```text
Soma da linha 0: 60
Soma da linha 1: 150
Soma da linha 2: 245
Diagonal principal: 155
Diagonal secundaria: 150
```

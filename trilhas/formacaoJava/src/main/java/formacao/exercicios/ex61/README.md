# Exercício 61 — Array Fixo (`int[]`, Índices `0..length-1`) e `for-each`

## 🎯 Objetivo
Manipular arrays unidimensionais de tamanho fixo (`int[]`), compreendendo indexação baseada em zero (`0` até `length - 1`), mutação por índice e leitura limpa com `for-each`.

## 📖 Conceito (Aprenda antes de codar)
Até agora guardamos cada valor em uma variável individual (`int nota1`, `int nota2`...). Isso se torna inviável quando precisamos lidar com dezenas ou milhares de medições! O **array** (`int[]`, `double[]`, `String[]`) é a estrutura de dados mais básica e veloz do Java: um bloco **contíguo de memória** de tamanho fixo onde todos os elementos têm o mesmo tipo.

Todo array em Java é **indexado a partir do zero**: se um array tem `5` elementos (`latencias.length == 5`), o primeiro elemento mora no índice `0` e o último mora obrigatoriamente no índice `4` (`latencias.length - 1`). Repare em um detalhe sintático importante em relação ao Módulo 1: em `String` chamamos o método `texto.length()` (com parênteses), mas em arrays lemos o atributo público final `array.length` (**sem parênteses**).

```java
int[] pontos = {10, 20, 30};

// 1) for clássico indexado: ideal quando precisamos do índice 'i' ou alterar o array!
for (int i = 0; i < pontos.length; i++) {
    pontos[i] += 5; // Altera diretamente a posição 'i' na memória
}

// 2) for-each (enhanced for): ideal para apenas LER todos os valores do início ao fim!
int soma = 0;
for (int p : pontos) {
    soma += p; // 'p' é uma cópia do valor; alterar 'p' NÃO altera o array!
}
```

## 📝 O que fazer
1. Declare o array `int[] latenciasMs = {42, 18, 95, 31, 64}`.
2. Imprima a quantidade de elementos (`latenciasMs.length`), o primeiro elemento (`latenciasMs[0]`) e o último elemento (`latenciasMs[latenciasMs.length - 1]`).
3. Usando um `for` clássico indexado (`0` até `< latenciasMs.length`), subtraia `5` de cada posição (`latenciasMs[i] -= 5`) e imprima cada item atualizado no formato `"Indice " + i + ": " + latenciasMs[i] + " ms"`.
4. Usando um laço `for-each` (`for (int ms : latenciasMs)`), acumule a soma dos novos valores e imprima `"Soma apos otimizacao: " + soma + " ms"`.

## 💡 Dica
Nunca tente modificar os elementos de um array atribuindo à variável temporária do `for-each` (`ms -= 5;`): `ms` recebe apenas uma cópia do inteiro, deixando o array original intacto! Para gravar no array, você precisa de `latenciasMs[i]`.

## ✅ Resultado esperado
```text
Total de medicoes: 5
Primeira: 42 ms | Ultima: 64 ms
Indice 0: 37 ms
Indice 1: 13 ms
Indice 2: 90 ms
Indice 3: 26 ms
Indice 4: 59 ms
Soma apos otimizacao: 225 ms
```

# Exercício 03 — Inteiros Gigantes (long), Sufixo L e Separador Visual _

## 🎯 Objetivo
Trabalhar com inteiros de 64 bits usando o tipo `long`, compreendendo por que o sufixo `L` é obrigatório acima de 2,14 bilhões e usando `_` para legibilidade.

## 📖 Conceito (Aprenda antes de codar)
Quando lidamos com IDs de banco de dados em larga escala, timestamps em milissegundos, população mundial ou tamanho de discos em bytes, o limite de 2,14 bilhões do `int` é rapidamente ultrapassado. Para isso existe o tipo primitivo `long`, que ocupa **8 bytes (64 bits)** na Stack e suporta números colossais até cerca de **9 quintilhões** (`9.223.372.036.854.775.807`).

Aqui mora a primeira regra do compilador que surpreende quem está começando: em Java, **todo literal numérico inteiro escrito sem sufixo nasce primeiro como `int`**. Portanto, escrever `long populacao = 8000000000;` **não compila**! O `javac` olha para `8000000000` antes mesmo de olhar para o `long` à esquerda e reclama: *integer number too large*. Para avisar ao compilador que o próprio literal já é de 64 bits, adicionamos o sufixo `L` ao final (`8000000000L`).

Além disso, desde o Java 7 (e amplamente usado no Java 25), você pode usar o sublinhado `_` como separador visual de milhares entre os dígitos. O compilador ignora completamente os `_` ao gerar o bytecode, mas seus olhos agradecem ao bater o olho no código:

```java
public class MetricasNuvem {
    public static void main(String[] args) {
        long requisicoesAno = 4_800_000_000L; // Sufixo L obrigatorio + separador visual _
        long mediaPorMes = requisicoesAno / 12;

        System.out.println("Requisicoes no ano: " + requisicoesAno);
        System.out.println("Media mensal: " + mediaPorMes);
    }
}
```

## 📝 O que fazer
1. Declare uma variável `long` chamada `transacoesAnuais` com o valor de 9 bilhões e 600 milhões usando separadores `_` e o sufixo `L` (`9_600_000_000L`).
2. Calcule a média mensal dividindo `transacoesAnuais` por `12` e guarde em uma variável `long mediaMensal`.
3. Declare `long armazenamentoBytes = 2_199_023_255_552L;` (equivalente a 2 Terabytes em bytes).
4. Imprima os três valores na ordem pedida no resultado esperado.

## 💡 Dica
Sempre escreva o sufixo `L` em letra MAIÚSCULA (`L`), nunca minúscula (`l`). Em muitas fontes de editores de código, `100l` parece `1001`! E lembre-se: na hora de imprimir no console, os separadores `_` não aparecem — apenas os dígitos puros.

## ✅ Resultado esperado
```text
Transacoes anuais: 9600000000
Media mensal: 800000000
Armazenamento (bytes): 2199023255552
```

# Exercício 52 — Padrão Contador e Acumulador (Soma, Média e Filtragem)

## 🎯 Objetivo
Aplicar os padrões clássicos de variável **contadora** e variável **acumuladora** combinados com filtragem condicional dentro de um laço `for`.

## 📖 Conceito (Aprenda antes de codar)
Dois dos padrões mais importantes da programação aparecem em quase todo relatório financeiro ou estatístico: o **contador** e o **acumulador**. Um **contador** (`quantidade++`) soma `1` toda vez que um evento de interesse acontece (por exemplo, quantos pedidos passaram no filtro). Já um **acumulador** (`soma += valor`) agrega valores variáveis a cada volta do laço (como o faturamento total do dia).

A regra de ouro é o **escopo**: contadores e acumuladores devem ser declarados e inicializados com `0` **antes** do laço começar. Se você declarar `int soma = 0;` dentro do bloco `{` do `for`, a variável será recriada e zerada a cada repetição, perdendo todo o histórico anterior!

```java
int qtdPares = 0;   // Contador declarado FORA do laço
int somaPares = 0;  // Acumulador declarado FORA do laço

for (int n = 1; n <= 6; n++) {
    if (n % 2 == 0) {
        qtdPares++;      // Conta +1 ocorrência
        somaPares += n;  // Acumula o valor atual (2 + 4 + 6 = 12)
    }
}
// Lembrete do Módulo 1: faça cast para (double) para evitar divisão inteira!
double media = (double) somaPares / qtdPares;
```

Observe também a conexão direta com o Módulo 1 (Tipos Primitivos): como `soma` e `quantidade` costumam ser `int`, escrever `soma / quantidade` faria uma **divisão inteira** truncando os centavos/decimais (`210 / 20` daria `10` em vez de `10.50`). Sempre converta um dos operandos com `(double)` antes de dividir e formate com `Locale.US` para garantir ponto decimal.

## 📝 O que fazer
1. Declare fora do laço os acumuladores e contadores necessários para percorrer os números inteiros de `1` até `20` (inclusive) em um único laço `for`.
2. A cada volta do laço, acumule a `somaTotal` de todos os números de `1` a `20`. Dentro do mesmo laço, verifique se o número é múltiplo de `4` (`n % 4 == 0`): se for, incremente `qtdMultiplos4` e some o número em `somaMultiplos4`.
3. Após o término do laço, calcule a `mediaGeral` (`somaTotal` dividido por `20` como `double`) e a `mediaMultiplos4` (`(double) somaMultiplos4 / qtdMultiplos4`).
4. Imprima as 5 linhas de resumo exatamente no formato esperado, usando `System.out.printf(Locale.US, ...)` com `%.2f` para as duas médias.

## 💡 Dica
Sempre proteja cálculos de média quando houver risco de o contador ser zero (`qtd > 0 ? (double) soma / qtd : 0.0`). E nunca esqueça de passar `Locale.US` como primeiro argumento do `printf` para não imprimir vírgula (`10,50`) em sistemas Windows em português!

## ✅ Resultado esperado
```text
Soma total (1..20): 210
Media geral: 10.50
Multiplos de 4 encontrados: 5
Soma dos multiplos de 4: 60
Media dos multiplos de 4: 12.00
```

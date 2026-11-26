# Exercício 53 — Gerando Tabelas e Séries (Tabuada e Juros Compostos)

## 🎯 Objetivo
Diferenciar séries independentes (onde cada termo depende apenas do índice `i`) de séries recorrentes (onde cada passo depende do estado anterior, como juros compostos).

## 📖 Conceito (Aprenda antes de codar)
Laços não servem apenas para resumir tudo em um único número no final: muitas vezes queremos **imprimir a evolução passo a passo** em formato de tabela. Nesse contexto, existem dois tipos clássicos de cálculo dentro de um laço:

1. **Série independente**: o valor de cada linha pode ser calculado diretamente a partir do contador `i`, sem depender da volta anterior. É o caso de uma tabuada (`resultado = base * i`).
2. **Série recorrente (estado evolutivo)**: o valor do passo atual depende do resultado calculado no passo anterior. É o caso dos **juros compostos** ("juros sobre juros"), em que o saldo do mês atual sofre incidência da taxa sobre o saldo já corrigido do mês anterior (`saldo = saldo * (1 + taxa)`).

```java
double saldo = 500.00;
double taxa = 0.10; // 10% ao mês

for (int mes = 1; mes <= 3; mes++) {
    saldo = saldo * (1.0 + taxa); // Atualiza o próprio saldo a cada mês!
    System.out.printf(Locale.US, "Mes %d: R$ %.2f%n", mes, saldo);
}
// Mes 1: 550.00 -> Mes 2: 605.00 -> Mes 3: 665.50
```

Perceba por que os juros compostos crescem de forma exponencial: no mês 2, os 10% incidem sobre `550.00` (gerando `55.00` de rendimento), e não apenas sobre os `500.00` iniciais.

## 📝 O que fazer
1. Imprima o cabeçalho `"=== Tabuada do 7 (1 a 5) ==="` e, usando um laço `for` de `1` a `5`, imprima cada linha no formato `"7 x i = resultado"`.
2. Imprima o cabeçalho `"=== Evolucao Juros Compostos ==="`.
3. Partindo de `double saldo = 1000.00` e `double taxaMensal = 0.02` (2% ao mês), simule `4` meses (`mes` de `1` até `4`). A cada mês, atualize `saldo = saldo * (1.0 + taxaMensal)` e imprima com `Locale.US` no formato `"Mes %d: R$ %.2f%n"`.

## 💡 Dica
Em `printf`, use `%n` em vez de `\n` para quebrar linha de forma portável entre Windows e Linux. Não arredonde a variável `saldo` no meio do cálculo: mantenha a precisão `double` em memória e formate com `%.2f` apenas na hora de exibir!

## ✅ Resultado esperado
```text
=== Tabuada do 7 (1 a 5) ===
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
=== Evolucao Juros Compostos ===
Mes 1: R$ 1020.00
Mes 2: R$ 1040.40
Mes 3: R$ 1061.21
Mes 4: R$ 1082.43
```

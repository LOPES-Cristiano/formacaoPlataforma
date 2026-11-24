# Exercício 07 — Expressões Aritméticas: Simulação de Reajuste Salarial

> **Missão 1 — Fundamentos Oracle SQL & DUAL**

## Objetivo

Calcular um reajuste de 10% sobre o salário dos funcionários diretamente na consulta `SELECT`.

## Conceito (Aprenda antes de codar)

O Oracle permite realizar operações matemáticas (`+`, `-`, `*`, `/`) diretamente sobre colunas numéricas na cláusula `SELECT`, sem alterar os dados gravados no banco.

Para simular um aumento de 10%, basta multiplicar o valor por `1.10`:

```sql
SELECT nome, salario, salario * 1.10 AS novo_salario FROM funcionarios;
```

## O que fazer

1. Consulte a tabela `funcionarios`.
2. Exiba `nome`, `salario` e o cálculo `salario * 1.10` com o alias `salario_reajustado`.

## Dica

Use ponto decimal (`1.10`), nunca vírgula, em números no SQL.

## Resultado esperado

6 linhas mostrando cada funcionário, seu salário atual e o salário com 10% de acréscimo (ex.: `Lucas Alves`, `8500`, `9350`).

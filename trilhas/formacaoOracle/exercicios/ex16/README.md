# Exercício 16 — Top-N Moderno no Oracle 12c+ com ORDER BY e FETCH FIRST

> **Missão 2 — Filtros, ROWNUM & FETCH FIRST**

## Objetivo

Listar os 3 funcionários com maiores salários combinando `ORDER BY ... DESC` e `FETCH FIRST 3 ROWS ONLY`.

## Conceito (Aprenda antes de codar)

A partir do **Oracle 12c**, o banco adotou a sintaxe padrão ANSI SQL para consultas **Top-N**:

```sql
SELECT nome, salario
FROM funcionarios
ORDER BY salario DESC
FETCH FIRST 3 ROWS ONLY;
```

Diferente do `ROWNUM`, o `FETCH FIRST` é aplicado **depois** da ordenação (`ORDER BY`), garantindo exatamente os maiores ou menores registros sem precisar de subqueries.

## O que fazer

1. Consulte `nome`, `cargo` e `salario` na tabela `funcionarios`.
2. Ordene pelo `salario` em ordem decrescente (`DESC`).
3. Retorne apenas os 3 primeiros usando `FETCH FIRST 3 ROWS ONLY`.

## Dica

`FETCH FIRST 3 ROWS ONLY` deve vir sempre ao final da consulta, após o `ORDER BY`.

## Resultado esperado

3 linhas ordenadas do maior para o menor salário: `Rafael Nunes` (12500), `Juliana Prado` (11000) e `Mariana Dias` (10200).

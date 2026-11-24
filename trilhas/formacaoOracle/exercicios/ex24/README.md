# Exercício 24 — Combinando Funções Oracle em Relatório de Clientes

> **Missão 3 — Funções Oracle**

## Objetivo

Montar uma consulta de relatório combinando `UPPER`, `NVL`, filtro `WHERE` e ordenação `ORDER BY`.

## Conceito (Aprenda antes de codar)

No dia a dia de um desenvolvedor Oracle, raramente usamos uma função isolada. Relatórios corporativos combinam:
1. Padronização de texto (`UPPER`),
2. Tratamento de nulos (`NVL`),
3. Filtro de registros ativos (`WHERE ativo = 1`),
4. Ordenação alfabética (`ORDER BY nome ASC`).

## O que fazer

1. Consulte a tabela `clientes`.
2. Selecione `UPPER(nome)` como `cliente`, `NVL(email, 'NÃO INFORMADO')` como `email_contato` e `estado`.
3. Filtre apenas os clientes ativos (`ativo = 1`) e ordene por `cliente ASC`.

## Dica

A ordem correta das cláusulas é `SELECT ... FROM ... WHERE ... ORDER BY ...;`.

## Resultado esperado

5 linhas de clientes ativos (sem `Diego Rocha`), com nomes em maiúsculas e ordenados alfabeticamente de `ANA SILVA` a `FELIPE LIMA`.

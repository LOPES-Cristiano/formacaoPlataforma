# Exercício 32 — Departamentos com Folha Salarial Acima de R$ 18.000

> **Missão 4 — Agregações & Relatórios Corporativos**

## Objetivo

Identificar departamentos cuja soma salarial mensal ultrapassa R$ 18.000 usando `GROUP BY` e `HAVING`.

## Conceito (Aprenda antes de codar)

Ao analisar desvios orçamentários, usamos `HAVING` sobre a soma (`SUM`) de cada grupo para destacar apenas os centros de custo que superam um teto definido.

## O que fazer

1. Consulte `departamento_id` e `SUM(salario)` com alias `total_salarios` na tabela `funcionarios`.
2. Agrupe por `departamento_id`.
3. Filtre com `HAVING total_salarios > 18000`.

## Dica

Use o alias `total_salarios` na condição do `HAVING`.

## Resultado esperado

1 linha: `departamento_id = 20` com `total_salarios = 22700`.

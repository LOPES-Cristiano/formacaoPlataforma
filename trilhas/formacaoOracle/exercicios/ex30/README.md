# Exercício 30 — Folha Salarial por Departamento

> **Missão 4 — Agregações & Relatórios Corporativos**

## Objetivo

Calcular a quantidade de colaboradores, o total da folha e a média salarial para cada `departamento_id`.

## Conceito (Aprenda antes de codar)

Relatórios de folha de pagamento por centro de custo (`departamento_id`) são um caso clássico de agregação em sistemas Oracle HCM/ERP.

## O que fazer

1. Consulte a tabela `funcionarios`.
2. Selecione `departamento_id`, `COUNT(*)` como `qtd_funcionarios`, `SUM(salario)` como `folha_departamento` e `AVG(salario)` como `media_salarial`.
3. Agrupe por `departamento_id` e ordene por `folha_departamento DESC`.

## Dica

Certifique-se de incluir `departamento_id` na cláusula `GROUP BY`.

## Resultado esperado

4 linhas agrupadas pelos departamentos 20 (folha 22700), 10 (folha 17700), 30 (11000) e 40 (9800).

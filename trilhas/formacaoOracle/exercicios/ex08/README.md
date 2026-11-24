# Exercício 08 — Valor Total em Estoque por Produto

> **Missão 1 — Fundamentos Oracle SQL & DUAL**

## Objetivo

Multiplicar duas colunas (`preco * estoque`) para calcular o capital imobilizado em cada produto.

## Conceito (Aprenda antes de codar)

Além de multiplicar colunas por constantes, podemos combinar **duas colunas numéricas** em expressões aritméticas.

Esse padrão é muito comum em relatórios financeiros e de inventário no Oracle ERP para calcular subtotais, margens e valores de estoque em tempo de consulta.

## O que fazer

1. Consulte a tabela `produtos`.
2. Selecione `nome`, `preco`, `estoque` e a expressão `preco * estoque` com o alias `valor_em_estoque`.

## Dica

Multiplique diretamente os nomes das colunas: `preco * estoque AS valor_em_estoque`.

## Resultado esperado

6 linhas com o valor em estoque de cada produto (ex.: `Notebook Pro` = `54000`, `Mouse Gamer` = `8100`, `Headset USB` = `0`).

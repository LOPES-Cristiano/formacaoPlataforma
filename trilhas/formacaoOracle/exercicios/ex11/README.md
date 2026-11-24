# Exercício 11 — Intervalos de Valores com BETWEEN

> **Missão 2 — Filtros, ROWNUM & FETCH FIRST**

## Objetivo

Selecionar funcionários cuja faixa salarial esteja entre R$ 9.000 e R$ 11.500 usando `BETWEEN`.

## Conceito (Aprenda antes de codar)

O operador **`BETWEEN valor_min AND valor_max`** verifica se um número ou data está dentro de um intervalo **inclusivo** (ou seja, inclui tanto o limite inferior quanto o superior).

Ele é equivalente a `salario >= 9000 AND salario <= 11500`, porém mais limpo e legível.

## O que fazer

1. Consulte `nome`, `cargo` e `salario` na tabela `funcionarios`.
2. Filtre os registros com `salario BETWEEN 9000 AND 11500`.

## Dica

Lembre-se de que `BETWEEN` sempre exige o par `BETWEEN minimo AND maximo`.

## Resultado esperado

4 linhas: `Mariana Dias` (10200), `Juliana Prado` (11000), `Thiago Reis` (9800) e `Camila Torres` (9200).

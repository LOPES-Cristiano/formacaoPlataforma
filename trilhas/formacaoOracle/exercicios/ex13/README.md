# Exercício 13 — Buscas por Padrão de Texto com LIKE

> **Missão 2 — Filtros, ROWNUM & FETCH FIRST**

## Objetivo

Localizar funcionários cujo cargo contenha a palavra `'Dev'` usando o operador `LIKE` e o curinga `%`.

## Conceito (Aprenda antes de codar)

O operador **`LIKE`** permite buscar padrões em colunas de texto utilizando dois caracteres curinga padrão SQL:

- **`%`**: representa zero, um ou vários caracteres quaisquer.
- **`_`**: representa exatamente um único caractere.

Exemplo: `WHERE cargo LIKE '%Dev%'` encontra qualquer cargo que contenha `Dev` em qualquer posição.

## O que fazer

1. Consulte `nome`, `cargo` e `salario` na tabela `funcionarios`.
2. Filtre apenas os registros onde `cargo LIKE '%Dev%'`.

## Dica

Use `%` antes e depois de `Dev` para encontrar a palavra em qualquer parte do texto.

## Resultado esperado

2 linhas: `Lucas Alves` (Dev Backend) e `Camila Torres` (Dev FullStack).

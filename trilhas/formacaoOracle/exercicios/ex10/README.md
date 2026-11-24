# Exercício 10 — Operadores Lógicos AND e OR em Produtos

> **Missão 2 — Filtros, ROWNUM & FETCH FIRST**

## Objetivo

Combinar múltiplas condições no `WHERE` usando `AND` para encontrar produtos ativos de alto valor.

## Conceito (Aprenda antes de codar)

Podemos combinar duas ou mais condições com os operadores lógicos:

- **`AND`**: exige que **todas** as condições sejam verdadeiras.
- **`OR`**: exige que **pelo menos uma** condição seja verdadeira.

```sql
SELECT nome, preco FROM produtos WHERE ativo = 1 AND preco >= 1000;
```

## O que fazer

1. Consulte `nome`, `categoria`, `preco` e `estoque` na tabela `produtos`.
2. Filtre apenas os produtos com `ativo = 1` **e** `preco >= 1000`.

## Dica

Use `WHERE ativo = 1 AND preco >= 1000;`.

## Resultado esperado

3 linhas: `Notebook Pro` (4500), `Monitor 27 4K` (1850) e `Cadeira Ergonômica` (1290).

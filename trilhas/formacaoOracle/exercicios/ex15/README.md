# Exercício 15 — Limitando Linhas no Oracle Clássico com ROWNUM

> **Missão 2 — Filtros, ROWNUM & FETCH FIRST**

## Objetivo

Limitar a saída de uma consulta a apenas 3 produtos utilizando a pseudocoluna clássica do Oracle `ROWNUM <= 3`.

## Conceito (Aprenda antes de codar)

Diferente do MySQL e PostgreSQL, o Oracle **não possui a cláusula `LIMIT`**.

Historicamente (desde o Oracle 8i até hoje em sistemas legados), a limitação de linhas no Oracle é feita pela pseudocoluna **`ROWNUM`** dentro do `WHERE`:

```sql
SELECT nome, preco FROM produtos WHERE ROWNUM <= 3;
```

> **Atenção:** `ROWNUM` é atribuído *antes* do `ORDER BY`. Para Top-N ordenado, veja o próximo exercício com `FETCH FIRST`.

## O que fazer

1. Consulte `nome`, `categoria` e `preco` na tabela `produtos`.
2. Limite o resultado às 3 primeiras linhas usando `WHERE ROWNUM <= 3`.

## Dica

Coloque `ROWNUM <= 3` na cláusula `WHERE`.

## Resultado esperado

Exatamente 3 linhas retornadas da tabela `produtos`.

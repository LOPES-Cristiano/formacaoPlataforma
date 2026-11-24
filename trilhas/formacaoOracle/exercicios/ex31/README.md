# Exercício 31 — Filtrando Grupos com HAVING em Categorias de Produtos

> **Missão 4 — Agregações & Relatórios Corporativos**

## Objetivo

Listar apenas categorias de produtos cujo preço médio seja superior a R$ 500 utilizando `HAVING`.

## Conceito (Aprenda antes de codar)

Uma distinção fundamental no Oracle SQL:
- **`WHERE`** filtra **linhas individuais** *antes* do `GROUP BY`.
- **`HAVING`** filtra **grupos agregados** *depois* do `GROUP BY`.

```sql
SELECT categoria, AVG(preco) AS preco_medio
FROM produtos
GROUP BY categoria
HAVING preco_medio > 500;
```

## O que fazer

1. Consulte a tabela `produtos`.
2. Selecione `categoria`, `COUNT(*)` como `qtd_produtos` e `AVG(preco)` como `preco_medio`.
3. Agrupe por `categoria` e filtre com `HAVING preco_medio > 500`.

## Dica

O `HAVING` sempre vem imediatamente após o `GROUP BY`.

## Resultado esperado

2 linhas: `Informática` (2 produtos, média 3175) e `Móveis` (1 produto, média 1290).

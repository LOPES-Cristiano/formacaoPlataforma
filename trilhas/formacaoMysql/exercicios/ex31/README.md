# Exercício 31 — Filtrar grupos agregados com HAVING

## Objetivo
Listar apenas as categorias de produtos que possuem mais de 1 produto cadastrado.

## Conceito (Aprenda antes de codar)
Enquanto `WHERE` filtra linhas individuais antes do agrupamento, a cláusula `HAVING` filtra grupos inteiros depois que o `GROUP BY` e as agregações já foram calculados.

## O que fazer
1. Selecione `categoria` e `COUNT(*) AS qtd_produtos` da tabela `produtos`.
2. Agrupe os dados com `GROUP BY categoria`.
3. Filtre os grupos usando `HAVING qtd_produtos > 1`.

## Dica
No MySQL, você pode usar o alias da coluna agregada (`qtd_produtos`) diretamente na cláusula `HAVING`.

## Resultado esperado
```text
categoria   | qtd_produtos
------------+-------------
Informática | 2           
Periféricos | 2           
(2 linhas)
```

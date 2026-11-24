# Exercício 10 — Comparadores numéricos em produtos

## Objetivo
Listar os produtos cujo preço unitário seja estritamente maior que `1000`.

## Conceito (Aprenda antes de codar)
Além da igualdade (`=`), o MySQL oferece os operadores relacionais `>`, `<`, `>=`, `<=` e `!=` (ou `<>`) para filtrar valores numéricos e datas.

## O que fazer
1. Selecione `nome`, `preco` e `estoque` da tabela `produtos`.
2. Aplique o filtro `WHERE preco > 1000`.
3. Execute e confira quais produtos de alto valor retornam.

## Dica
Valores numéricos não levam aspas: escreva `1000` e não `'1000'`.

## Resultado esperado
```text
nome               | preco | estoque
-------------------+-------+--------
Notebook Pro       | 4500  | 12     
Monitor 27 4K      | 1850  | 8      
Cadeira Ergonômica | 1290  | 5      
(3 linhas)
```

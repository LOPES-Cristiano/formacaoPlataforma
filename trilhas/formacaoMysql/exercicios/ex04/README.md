# Exercício 04 — Eliminar duplicatas com DISTINCT

## Objetivo
Listar cada sigla de `estado` presente na tabela `clientes` sem repetições.

## Conceito (Aprenda antes de codar)
Quando uma coluna possui valores repetidos em várias linhas, o modificador `SELECT DISTINCT` instrui o MySQL a retornar apenas uma ocorrência de cada valor distinto.

## O que fazer
1. Utilize `SELECT DISTINCT` seguido da coluna `estado`.
2. Aponte a consulta para a tabela `clientes`.
3. Execute e observe que `SP` e `PR` aparecem apenas uma vez cada.

## Dica
`DISTINCT` sempre deve aparecer imediatamente após a palavra-chave `SELECT`.

## Resultado esperado
```text
estado
------
SP    
PR    
MG    
RJ    
(4 linhas)
```

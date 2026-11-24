# Exercício 05 — Combinações únicas com DISTINCT em múltiplas colunas

## Objetivo
Obter pares únicos de `cidade` e `estado` a partir do cadastro de `clientes`.

## Conceito (Aprenda antes de codar)
Quando aplicado a mais de uma coluna, `DISTINCT` avalia a combinação inteira da linha projetada. Duas linhas só são consideradas duplicadas se todos os campos selecionados forem idênticos.

## O que fazer
1. Escreva `SELECT DISTINCT cidade, estado`.
2. Consulte a tabela `clientes`.
3. Verifique quantas combinações únicas de cidade e estado existem na base.

## Dica
Não é necessário repetir `DISTINCT` para cada coluna; uma única palavra-chave no início do `SELECT` vale para toda a lista de colunas.

## Resultado esperado
```text
cidade         | estado
---------------+-------
São Paulo      | SP    
Curitiba       | PR    
Belo Horizonte | MG    
Rio de Janeiro | RJ    
(4 linhas)
```

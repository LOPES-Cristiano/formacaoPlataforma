# Exercício 20 — Medir comprimento de strings com CHAR_LENGTH

## Objetivo
Calcular quantos caracteres possui o nome de cada produto e ordenar do nome mais longo para o mais curto.

## Conceito (Aprenda antes de codar)
No MySQL, `CHAR_LENGTH(str)` retorna a quantidade exata de caracteres de uma string (mesmo com acentos), enquanto `LENGTH(str)` mede em bytes em UTF-8.

## O que fazer
1. Selecione `nome` e `CHAR_LENGTH(nome)` com o alias `tamanho_nome` da tabela `produtos`.
2. Ordene o resultado por `tamanho_nome DESC`.
3. Execute e observe qual produto possui o nome mais extenso.

## Dica
Você pode referenciar o alias `tamanho_nome` diretamente na cláusula `ORDER BY`.

## Resultado esperado
```text
nome               | tamanho_nome
-------------------+-------------
Cadeira Ergonômica | 18          
Teclado Mecânico   | 16          
Monitor 27 4K      | 13          
Notebook Pro       | 12          
Mouse Gamer        | 11          
Headset USB        | 11          
(6 linhas)
```

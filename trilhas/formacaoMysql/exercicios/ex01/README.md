# Exercício 01 — Listar todos os clientes com SELECT *

## Objetivo
Consultar todos os registros e colunas da tabela `clientes` usando o comando básico `SELECT`.

## Conceito (Aprenda antes de codar)
No MySQL, a instrução `SELECT * FROM tabela` recupera todas as colunas e linhas armazenadas em uma tabela. O asterisco (`*`) é útil para exploração inicial de dados, permitindo inspecionar rapidamente a estrutura e o conteúdo disponível.

## O que fazer
1. Escreva uma consulta `SELECT` utilizando `*` para trazer todas as colunas.
2. Aponte a cláusula `FROM` para a tabela `clientes`.
3. Finalize a instrução com ponto e vírgula (`;`) e execute para conferir os 6 clientes cadastrados.

## Dica
No MySQL, palavras-chave como `SELECT` e `FROM` não diferenciam maiúsculas de minúsculas, mas escrevê-las em MAIÚSCULAS melhora a legibilidade.

## Resultado esperado
```text
id | nome         | email            | cidade         | estado | ativo | data_cadastro
---+--------------+------------------+----------------+--------+-------+--------------
1  | Ana Silva    | ana@email.com    | São Paulo      | SP     | 1     | 2025-01-10   
2  | Bruno Costa  | bruno@email.com  | Curitiba       | PR     | 1     | 2025-02-14   
3  | Carla Mendes | carla@email.com  | Belo Horizonte | MG     | 1     | 2025-03-05   
4  | Diego Rocha  | NULL             | São Paulo      | SP     | 0     | 2025-03-22   
5  | Elena Souza  | elena@email.com  | Rio de Janeiro | RJ     | 1     | 2025-04-18   
6  | Felipe Lima  | felipe@email.com | Curitiba       | PR     | 1     | 2025-05-09   
(6 linhas)
```

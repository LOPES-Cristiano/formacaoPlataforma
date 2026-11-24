# Exercício 01 — Primeira Consulta SELECT em PostgreSQL

## Objetivo
Consultar todos os registros da tabela `clientes` usando o comando fundamental `SELECT` no PostgreSQL.

## Conceito (Aprenda antes de codar)
No **PostgreSQL**, os dados são armazenados em tabelas relacionais compostas por colunas (atributos) e linhas (tuplas).
O comando `SELECT * FROM tabela;` retorna todas as colunas e linhas disponíveis. Em PostgreSQL, o ponto e vírgula (`;`) encerra cada instrução SQL.

## O que fazer
1. Abra o arquivo `exercicio01.sql`.
2. Escreva uma consulta `SELECT` para listar todas as colunas da tabela `clientes`.
3. Execute o script no simulador e verifique as 6 linhas retornadas.

## Dica
Use `SELECT * FROM clientes;` para inspecionar rapidamente a estrutura e os dados de uma tabela.

## Resultado esperado
```text
id | nome         | email           | cidade         | estado | ativo | data_cadastro
---+--------------+-----------------+----------------+--------+-------+--------------
1  | Ana Silva    | ana@email.com   | São Paulo      | SP     | 1     | 2025-01-10
2  | Bruno Costa  | bruno@email.com | Curitiba       | PR     | 1     | 2025-02-14
3  | Carla Mendes | carla@email.com | Belo Horizonte | MG     | 1     | 2025-03-05
4  | Diego Rocha  | NULL            | São Paulo      | SP     | 0     | 2025-03-22
5  | Elena Souza  | elena@email.com | Rio de Janeiro | RJ     | 1     | 2025-04-18
6  | Felipe Lima  | felipe@email.com| Curitiba       | PR     | 1     | 2025-05-09
(6 linhas)
```

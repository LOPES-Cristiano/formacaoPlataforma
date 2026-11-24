# Exercício 02 — Selecionando Colunas Específicas (Projeção)

## Objetivo
Retornar apenas as colunas necessárias de uma tabela, evitando tráfego desnecessário de rede e disco.

## Conceito (Aprenda antes de codar)
Em ambientes de produção com **PostgreSQL**, evitar `SELECT *` é uma boa prática essencial: projetar apenas as colunas necessárias reduz I/O, permite uso de *Index-Only Scans* e protege a aplicação contra mudanças de esquema.

## O que fazer
1. Abra o arquivo `exercicio02.sql`.
2. Consulte apenas as colunas `nome`, `email` e `cidade` da tabela `clientes`.
3. Execute e valide que apenas essas 3 colunas aparecem na saída.

## Dica
Separe os nomes das colunas por vírgula logo após `SELECT`: `SELECT col1, col2, col3 FROM clientes;`.

## Resultado esperado
```text
nome         | email            | cidade
-------------+------------------+---------------
Ana Silva    | ana@email.com    | São Paulo
Bruno Costa  | bruno@email.com  | Curitiba
Carla Mendes | carla@email.com  | Belo Horizonte
Diego Rocha  | NULL             | São Paulo
Elena Souza  | elena@email.com  | Rio de Janeiro
Felipe Lima  | felipe@email.com | Curitiba
(6 linhas)
```

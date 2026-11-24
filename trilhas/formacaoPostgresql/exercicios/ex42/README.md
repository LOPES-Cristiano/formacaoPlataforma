# Exercício 42 — Inserindo Novos Registros com INSERT INTO

## Objetivo
Inserir um novo cliente na tabela `clientes` e validar o registro logo em seguida com `SELECT`.

## Conceito (Aprenda antes de codar)
O comando `INSERT INTO tabela (colunas) VALUES (...)` adiciona novas tuplas. Especificar explicitamente a lista de colunas é uma boa prática para evitar quebras caso novas colunas sejam adicionadas à tabela no futuro.

## O que fazer
1. Abra o arquivo `exercicio42.sql`.
2. Insira o cliente `(7, 'Gabriela Martins', 'gabi@email.com', 'Florianópolis', 'SC', 1, '2025-05-20')` na tabela `clientes`.
3. Em seguida, execute um `SELECT * FROM clientes WHERE id = 7;` para confirmar a inserção.

## Dica
Você pode executar múltiplos comandos no mesmo arquivo separados por ponto e vírgula (`;`).

## Resultado esperado
```text
1 linha inserida em 'clientes'.

id | nome             | email          | cidade        | estado | ativo | data_cadastro
---+------------------+----------------+---------------+--------+-------+--------------
7  | Gabriela Martins | gabi@email.com | Florianópolis | SC     | 1     | 2025-05-20
(1 linha)
```

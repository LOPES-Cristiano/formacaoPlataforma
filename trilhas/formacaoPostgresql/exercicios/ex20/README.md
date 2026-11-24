# Exercício 20 — Concatenando Colunas com CONCAT

## Objetivo
Montar uma string formatada combinando múltiplas colunas de texto de forma segura contra nulos.

## Conceito (Aprenda antes de codar)
No PostgreSQL, o operador `||` retorna `NULL` se qualquer operando for `NULL`. Já a função `CONCAT(a, b, ...)` ignora valores nulos com segurança, sendo ideal para montar endereços, rótulos e relatórios.

## O que fazer
1. Abra o arquivo `exercicio20.sql`.
2. Consulte `CONCAT(nome, ' - ', cidade, '/', estado)` com o alias `cliente_localizacao` da tabela `clientes`.
3. Execute e verifique a etiqueta formatada de cada cliente.

## Dica
Use `SELECT CONCAT(nome, ' - ', cidade, '/', estado) AS cliente_localizacao FROM clientes;`.

## Resultado esperado
```text
cliente_localizacao
----------------------------------
Ana Silva - São Paulo/SP
Bruno Costa - Curitiba/PR
Carla Mendes - Belo Horizonte/MG
Diego Rocha - São Paulo/SP
Elena Souza - Rio de Janeiro/RJ
Felipe Lima - Curitiba/PR
(6 linhas)
```

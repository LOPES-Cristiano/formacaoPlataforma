# Exercício 15 — Ordenando Resultados com ORDER BY

## Objetivo
Classificar registros em ordem decrescente para destacar os maiores salários da empresa.

## Conceito (Aprenda antes de codar)
Sem `ORDER BY`, o PostgreSQL não garante nenhuma ordem fixa de retorno. Use `ASC` (crescente, padrão) ou `DESC` (decrescente) para definir exatamente como os dados devem ser apresentados.

## O que fazer
1. Abra o arquivo `exercicio15.sql`.
2. Consulte `nome`, `cargo` e `salario` da tabela `funcionarios` ordenados do maior para o menor `salario`.
3. Execute e confira o ranking salarial completo.

## Dica
Adicione `ORDER BY salario DESC;` ao final da consulta.

## Resultado esperado
```text
nome          | cargo               | salario
--------------+---------------------+--------
Rafael Nunes  | DBA Senior          | 12500
Juliana Prado | Product Manager     | 11000
Mariana Dias  | Engenheira de Dados | 10200
Thiago Reis   | AppSec Analyst      | 9800
Camila Torres | Dev FullStack       | 9200
Lucas Alves   | Dev Backend         | 8500
(6 linhas)
```

# Exercício 13 — Filtrar intervalos com BETWEEN

## Objetivo
Listar funcionários com salário entre `9000` e `11000` (inclusive).

## Conceito (Aprenda antes de codar)
O operador `BETWEEN inicio AND fim` seleciona valores dentro de uma faixa fechada, ou seja, inclui tanto o limite inferior quanto o limite superior.

## O que fazer
1. Selecione `nome`, `cargo` e `salario` da tabela `funcionarios`.
2. Aplique o filtro `WHERE salario BETWEEN 9000 AND 11000`.
3. Execute e verifique que salários iguais a `11000` também entram no resultado.

## Dica
`BETWEEN 9000 AND 11000` é equivalente a `salario >= 9000 AND salario <= 11000`.

## Resultado esperado
```text
nome          | cargo               | salario
--------------+---------------------+--------
Mariana Dias  | Engenheira de Dados | 10200  
Juliana Prado | Product Manager     | 11000  
Thiago Reis   | AppSec Analyst      | 9800   
Camila Torres | Dev FullStack       | 9200   
(4 linhas)
```

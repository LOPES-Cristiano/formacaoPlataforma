# Exercício 08 — Projeção de Folha Anual de Funcionários

## Objetivo
Combinar aliases e cálculos aritméticos na tabela `funcionarios` para projetar o custo salarial anual.

## Conceito (Aprenda antes de codar)
Relatórios financeiros em PostgreSQL frequentemente calculam projeções diretamente no banco de dados. Isso garante consistência entre diferentes serviços que consomem a mesma base.

## O que fazer
1. Abra o arquivo `exercicio08.sql`.
2. Consulte `nome` como `colaborador`, `cargo`, `salario` e `salario * 12` como `salario_anual` da tabela `funcionarios`.
3. Execute e verifique a projeção anual dos 6 colaboradores.

## Dica
Combine aliases claros e a multiplicação `salario * 12 AS salario_anual`.

## Resultado esperado
```text
colaborador   | cargo               | salario | salario_anual
--------------+---------------------+---------+--------------
Lucas Alves   | Dev Backend         | 8500    | 102000
Mariana Dias  | Engenheira de Dados | 10200   | 122400
Rafael Nunes  | DBA Senior          | 12500   | 150000
Juliana Prado | Product Manager     | 11000   | 132000
Thiago Reis   | AppSec Analyst      | 9800    | 117600
Camila Torres | Dev FullStack       | 9200    | 110400
(6 linhas)
```

# Exercício 07 — Simulação de reajuste salarial de 10%

## Objetivo
Projetar um aumento de 10% sobre o salário atual de cada colaborador na tabela `funcionarios`.

## Conceito (Aprenda antes de codar)
Expressões aritméticas com constantes decimais (como `salario * 1.1`) são ideais para simulações financeiras e relatórios gerenciais sem modificar os dados originais da tabela.

## O que fazer
1. Selecione `nome` e `salario` da tabela `funcionarios`.
2. Inclua o cálculo `salario * 1.1` nomeado com o alias `novo_salario`.
3. Execute e confira o valor reajustado para os 6 funcionários.

## Dica
Multiplicar por `1.1` equivale a somar 10% ao valor original.

## Resultado esperado
```text
nome          | salario | novo_salario
--------------+---------+-------------
Lucas Alves   | 8500    | 9350        
Mariana Dias  | 10200   | 11220       
Rafael Nunes  | 12500   | 13750       
Juliana Prado | 11000   | 12100       
Thiago Reis   | 9800    | 10780       
Camila Torres | 9200    | 10120       
(6 linhas)
```

# Exercício 03 — Renomear colunas com aliases (AS)

## Objetivo
Exibir dados da tabela `funcionarios` utilizando apelidos (aliases) descritivos para o cabeçalho do relatório.

## Conceito (Aprenda antes de codar)
A cláusula `AS` permite atribuir um apelido temporário (alias) a uma coluna ou expressão no resultado da consulta, sem alterar o nome real da coluna no banco de dados.

## O que fazer
1. Selecione `nome` com o alias `funcionario`.
2. Selecione `cargo` com o alias `funcao` e `salario` com o alias `salario_mensal`.
3. Consulte a tabela `funcionarios` e confirme os novos nomes no cabeçalho.

## Dica
Evite espaços nos aliases usando `snake_case` (como `salario_mensal`), o que facilita o consumo do resultado em APIs e planilhas.

## Resultado esperado
```text
funcionario   | funcao              | salario_mensal
--------------+---------------------+---------------
Lucas Alves   | Dev Backend         | 8500          
Mariana Dias  | Engenheira de Dados | 10200         
Rafael Nunes  | DBA Senior          | 12500         
Juliana Prado | Product Manager     | 11000         
Thiago Reis   | AppSec Analyst      | 9800          
Camila Torres | Dev FullStack       | 9200          
(6 linhas)
```

# Exercício 37 — INNER JOIN entre funcionários e departamentos

## Objetivo
Exibir o nome do funcionário, seu cargo, o nome do departamento em que atua e o salário.

## Conceito (Aprenda antes de codar)
Em bancos relacionais normalizados, a tabela `funcionarios` guarda apenas `departamento_id`. O `INNER JOIN` com `departamentos` traz o nome legível da área.

## O que fazer
1. Una `funcionarios f` com `departamentos d` usando `ON f.departamento_id = d.id`.
2. Selecione `f.nome AS funcionario`, `f.cargo`, `d.nome AS departamento` e `f.salario`.
3. Ordene por `f.salario DESC`.

## Dica
Repare que tanto `funcionarios` quanto `departamentos` têm a coluna `nome`; por isso os aliases `AS funcionario` e `AS departamento` são indispensáveis.

## Resultado esperado
```text
funcionario   | cargo               | departamento | salario
--------------+---------------------+--------------+--------
Rafael Nunes  | DBA Senior          | Dados        | 12500  
Juliana Prado | Product Manager     | Produto      | 11000  
Mariana Dias  | Engenheira de Dados | Dados        | 10200  
Thiago Reis   | AppSec Analyst      | Segurança    | 9800   
Camila Torres | Dev FullStack       | Engenharia   | 9200   
Lucas Alves   | Dev Backend         | Engenharia   | 8500   
(6 linhas)
```

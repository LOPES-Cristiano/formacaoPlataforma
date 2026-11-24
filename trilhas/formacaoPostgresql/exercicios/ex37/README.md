# Exercício 37 — Funcionários e Seus Departamentos

## Objetivo
Cruzar `funcionarios` com `departamentos` para exibir o nome do departamento ao lado de cada colaborador.

## Conceito (Aprenda antes de codar)
Na modelagem relacional normalizada (3FN), o nome do departamento fica armazenado em uma única tabela e referenciado por `departamento_id`. O `JOIN` recompõe essa informação na leitura sem duplicar dados.

## O que fazer
1. Abra o arquivo `exercicio37.sql`.
2. Faça um `INNER JOIN` entre `funcionarios f` e `departamentos d` em `f.departamento_id = d.id`.
3. Retorne `f.nome AS funcionario`, `f.cargo`, `d.nome AS departamento` e `f.salario`, ordenados por `departamento ASC`.

## Dica
Como ambas as tabelas têm a coluna `nome`, use aliases (`f.nome AS funcionario`, `d.nome AS departamento`).

## Resultado esperado
```text
funcionario   | cargo               | departamento | salario
--------------+---------------------+--------------+--------
Mariana Dias  | Engenheira de Dados | Dados        | 10200
Rafael Nunes  | DBA Senior          | Dados        | 12500
Lucas Alves   | Dev Backend         | Engenharia   | 8500
Camila Torres | Dev FullStack       | Engenharia   | 9200
Juliana Prado | Product Manager     | Produto      | 11000
Thiago Reis   | AppSec Analyst      | Segurança    | 9800
(6 linhas)
```

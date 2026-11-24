# Exercício 34 — Funcionários e Seus Departamentos com INNER JOIN

> **Missão 5 — JOINs & Consultas Multi-Tabela**

## Objetivo

Exibir cada funcionário acompanhado do nome do seu departamento cruzando `funcionarios` e `departamentos`.

## Conceito (Aprenda antes de codar)

Quando duas tabelas possuem colunas com o mesmo nome (como `id` e `nome` em `funcionarios` e `departamentos`), é obrigatório qualificar cada coluna com o alias da tabela (`f.nome`, `d.nome`) para evitar o erro Oracle **`ORA-00918: column ambiguously defined`**.

## O que fazer

1. Una `funcionarios f` com `departamentos d` usando `ON f.departamento_id = d.id`.
2. Selecione `f.nome AS funcionario`, `f.cargo`, `d.nome AS departamento` e `f.salario`.
3. Ordene por `f.salario DESC`.

## Dica

Sempre dê aliases distintos (`funcionario` e `departamento`) quando ambas as tabelas têm uma coluna `nome`.

## Resultado esperado

6 linhas com nome do funcionário, cargo, nome do departamento (`Dados`, `Produto`, `Segurança`, `Engenharia`) e salário.

# Exercício 46 — Criando uma View Corporativa com CREATE OR REPLACE VIEW

> **Missão 7 — Views, Índices & Introdução ao PL/SQL**

## Objetivo

Encapsular uma consulta com `INNER JOIN` em uma View reutilizável usando `CREATE OR REPLACE VIEW`.

## Conceito (Aprenda antes de codar)

Uma **View** é uma consulta armazenada no dicionário de dados do Oracle que se comporta como uma tabela virtual. Ela simplifica relatórios recorrentes e ajuda a controlar segurança de acesso (expondo apenas colunas autorizadas).

No Oracle, o modificador **`OR REPLACE`** permite atualizar a definição da view sem precisar apagá-la antes:

```sql
CREATE OR REPLACE VIEW vw_folha_departamentos AS
SELECT d.nome AS departamento, f.nome AS funcionario, f.salario
FROM departamentos d
INNER JOIN funcionarios f ON d.id = f.departamento_id;
```

## O que fazer

1. Crie (ou substitua) a view `vw_folha_departamentos` contendo `d.nome AS departamento`, `f.nome AS funcionario` e `f.salario`, unindo `departamentos d` e `funcionarios f`.

## Dica

A estrutura é `CREATE OR REPLACE VIEW nome_da_view AS SELECT ...;`.

## Resultado esperado

Mensagem de validação Oracle confirmando que o comando `CREATE OR` / `VIEW` foi validado e executado com sucesso.

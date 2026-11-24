# Exercício 49 — Criando uma Stored Procedure Oracle

> **Missão 7 — Views, Índices & Introdução ao PL/SQL**

## Objetivo

Definir uma **Stored Procedure** em PL/SQL com `CREATE OR REPLACE PROCEDURE` para encapsular uma regra de negócio.

## Conceito (Aprenda antes de codar)

**Stored Procedures** são rotinas PL/SQL nomeadas e compiladas dentro do Oracle Database, permitindo centralizar regras de negócio (como reajustes salariais ou fechamento de pedidos) com alta performance e segurança.

```sql
CREATE OR REPLACE PROCEDURE prc_reajustar_salario (
  p_departamento_id IN NUMBER,
  p_percentual IN NUMBER
) IS
BEGIN
  UPDATE funcionarios SET salario = salario * p_percentual WHERE departamento_id = p_departamento_id
END;
```

## O que fazer

1. Crie uma procedure chamada `prc_reajustar_salario` com `CREATE OR REPLACE PROCEDURE` recebendo os parâmetros `p_departamento_id IN NUMBER` e `p_percentual IN NUMBER`.
2. No corpo `IS BEGIN ... END;`, escreva a lógica de atualização da tabela `funcionarios`.

## Dica

Em PL/SQL, parâmetros de entrada usam o modo `IN` (ex.: `p_departamento_id IN NUMBER`).

## Resultado esperado

Mensagem de validação Oracle confirmando que o comando `CREATE OR` (`PROCEDURE`) foi validado e executado com sucesso.

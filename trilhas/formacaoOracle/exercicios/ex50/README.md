# Exercício 50 — Criando uma Trigger de Auditoria Oracle

> **Missão 7 — Views, Índices & Introdução ao PL/SQL**

## Objetivo

Criar uma **Trigger** (`CREATE OR REPLACE TRIGGER`) que reage automaticamente a alterações na tabela `funcionarios`.

## Conceito (Aprenda antes de codar)

Uma **Trigger** (gatilho) no Oracle é um bloco PL/SQL disparado automaticamente pelo banco quando ocorre um evento DML (`INSERT`, `UPDATE` ou `DELETE`) em uma tabela.

Triggers `BEFORE` ou `AFTER ... FOR EACH ROW` dão acesso às pseudovariáveis **`:OLD`** (valor anterior) e **`:NEW`** (novo valor), sendo muito utilizadas em auditoria e integridade corporativa:

```sql
CREATE OR REPLACE TRIGGER trg_auditoria_salario
AFTER UPDATE OF salario ON funcionarios
FOR EACH ROW
BEGIN
  INSERT INTO auditoria_acesso (id, usuario, acao, criado_em) VALUES (1, :NEW.nome, 'UPDATE_SALARIO', SYSDATE)
END;
```

## O que fazer

1. Crie a trigger `trg_auditoria_salario` com `CREATE OR REPLACE TRIGGER`.
2. Configure o disparo `AFTER UPDATE OF salario ON funcionarios FOR EACH ROW`.
3. No corpo `BEGIN ... END;`, registre a ação de auditoria utilizando `:NEW.nome` e `SYSDATE`.

## Dica

Para fechar sua jornada na Formação Oracle, revise o uso de `CREATE OR REPLACE TRIGGER`, `FOR EACH ROW` e `:NEW`.

## Resultado esperado

Mensagem de validação Oracle confirmando que o comando `CREATE OR` (`TRIGGER`) foi validado e executado com sucesso. Parabéns por concluir os 50 exercícios da Formação Oracle!

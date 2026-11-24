# Exercício 48 — Automatizar regras com CREATE TRIGGER

## Objetivo
Criar um gatilho (`TRIGGER`) `BEFORE INSERT` na tabela `clientes` para garantir que a sigla do `estado` seja sempre salva em maiúsculas.

## Conceito (Aprenda antes de codar)
Triggers são blocos disparados automaticamente pelo MySQL antes (`BEFORE`) ou depois (`AFTER`) de eventos `INSERT`, `UPDATE` ou `DELETE`. O prefixo `NEW` representa os dados da linha que está entrando.

## O que fazer
1. Declare `CREATE TRIGGER trg_padroniza_uf BEFORE INSERT ON clientes`.
2. Adicione `FOR EACH ROW SET NEW.estado = UPPER(NEW.estado);`.
3. Execute e confirme a validação do trigger.

## Dica
Use triggers com moderação para validações e auditoria de dados; regras de negócio muito complexas costumam ficar melhores na camada de aplicação.

## Resultado esperado
```text
[MYSQL] Comando CREATE TRIGGER validado e executado com sucesso.
```

# Exercício 49 — Criar rotina armazenada com CREATE PROCEDURE

## Objetivo
Definir uma stored procedure chamada `sp_listar_produtos_ativos` que retorna os produtos ativos ordenados pelo maior preço.

## Conceito (Aprenda antes de codar)
Stored Procedures armazenam rotinas SQL diretamente no servidor MySQL, permitindo reutilização centralizada, controle de permissões e menor tráfego entre aplicação e banco.

## O que fazer
1. Declare `CREATE PROCEDURE sp_listar_produtos_ativos()`.
2. Escreva o corpo da rotina selecionando `id`, `nome`, `preco` e `estoque` de `produtos` onde `ativo = 1`, ordenado por `preco DESC`.
3. Execute e confirme a criação da procedure.

## Dica
Para executar uma procedure no MySQL, utiliza-se o comando `CALL sp_listar_produtos_ativos();`.

## Resultado esperado
```text
[MYSQL] Comando CREATE PROCEDURE validado e executado com sucesso.
```

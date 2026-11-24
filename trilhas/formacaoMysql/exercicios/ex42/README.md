# Exercício 42 — Inserir múltiplos registros com INSERT INTO

## Objetivo
Cadastrar dois novos clientes em um único comando `INSERT INTO` e validar os registros inseridos com `SELECT`.

## Conceito (Aprenda antes de codar)
O MySQL suporta inserção em lote (multi-row insert), listando várias tuplas separadas por vírgula após `VALUES`. Isso é muito mais rápido do que executar vários `INSERT` individuais.

## O que fazer
1. Escreva `INSERT INTO clientes (id, nome, email, cidade, estado, ativo, data_cadastro) VALUES ...`.
2. Insira os clientes `7` (`Gabriela Luz`, `gabriela@email.com`, `Porto Alegre`, `RS`, `1`, `2025-05-21`) e `8` (`Henrique Vaz`, `henrique@email.com`, `Recife`, `PE`, `1`, `2025-05-21`).
3. Em seguida, execute `SELECT id, nome, cidade, estado FROM clientes WHERE id >= 7;` para conferir os novos registros.

## Dica
Você pode executar múltiplos comandos SQL no mesmo script separando cada instrução com ponto e vírgula (`;`).

## Resultado esperado
```text
2 linhas inseridas em 'clientes'.

id | nome         | cidade       | estado
---+--------------+--------------+-------
7  | Gabriela Luz | Porto Alegre | RS    
8  | Henrique Vaz | Recife       | PE    
(2 linhas)
```

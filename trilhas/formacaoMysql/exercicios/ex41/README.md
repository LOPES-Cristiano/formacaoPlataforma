# Exercício 41 — Criar tabela com CREATE TABLE e AUTO_INCREMENT

## Objetivo
Definir uma nova tabela `categorias_log` no MySQL utilizando tipos adequados e chave primária com `AUTO_INCREMENT`.

## Conceito (Aprenda antes de codar)
DDL (Data Definition Language) define a estrutura do banco. No MySQL, `AUTO_INCREMENT` gera automaticamente identificadores numéricos sequenciais para a `PRIMARY KEY`.

## O que fazer
1. Escreva `CREATE TABLE categorias_log (...)`.
2. Defina as colunas: `id INT AUTO_INCREMENT PRIMARY KEY`, `nome VARCHAR(100) NOT NULL`, `descricao VARCHAR(255)` e `criado_em DATE`.
3. Execute o comando e confirme a mensagem de criação com 4 colunas.

## Dica
Você pode usar `CREATE TABLE IF NOT EXISTS` em scripts de migração para evitar erros caso a tabela já exista.

## Resultado esperado
```text
Tabela 'categorias_log' criada com sucesso (4 colunas).
```

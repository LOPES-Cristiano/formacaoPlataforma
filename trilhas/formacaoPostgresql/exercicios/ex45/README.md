# Exercício 45 — Constraints no PostgreSQL (UNIQUE, NOT NULL e CHECK)

## Objetivo
Criar uma tabela de usuários com restrições de integridade (`UNIQUE`, `NOT NULL`, `CHECK`), inserir um registro e consultá-lo.

## Conceito (Aprenda antes de codar)
Constraints garantem regras de domínio diretamente no motor do **PostgreSQL**:
- `NOT NULL` impede valores ausentes;
- `UNIQUE` bloqueia duplicidades (como e-mails repetidos);
- `CHECK (...)` valida expressões booleanas antes de aceitar qualquer inserção ou atualização.

## O que fazer
1. Abra o arquivo `exercicio45.sql`.
2. Crie a tabela `usuarios_app` com `id SERIAL PRIMARY KEY`, `email TEXT UNIQUE NOT NULL`, `perfil TEXT NOT NULL CHECK (perfil IN ('ADMIN', 'USER'))` e `metadados JSONB`.
3. Insira 1 registro `(1, 'admin@empresa.com', 'ADMIN', '{"mfa": true}')` e consulte `SELECT * FROM usuarios_app;`.

## Dica
Separe o `CREATE TABLE`, o `INSERT INTO` e o `SELECT` por ponto e vírgula (`;`).

## Resultado esperado
```text
Tabela 'usuarios_app' criada com sucesso (4 colunas).

1 linha inserida em 'usuarios_app'.

id | email             | perfil | metadados
---+-------------------+--------+--------------
1  | admin@empresa.com | ADMIN  | {"mfa": true}
(1 linha)
```

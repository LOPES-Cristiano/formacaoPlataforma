# Exercício 11 — Busca Case-Insensitive com ILIKE

## Objetivo
Utilizar o operador `ILIKE`, exclusivo do PostgreSQL, para buscar padrões de texto ignorando maiúsculas e minúsculas.

## Conceito (Aprenda antes de codar)
Enquanto o operador padrão `LIKE` diferencia maiúsculas de minúsculas no PostgreSQL (case-sensitive), o **`ILIKE`** faz correspondência case-insensitive de forma nativa. O curinga `%` representa qualquer sequência de caracteres e `_` representa um único caractere.

## O que fazer
1. Abra o arquivo `exercicio11.sql`.
2. Consulte `nome` e `cargo` da tabela `funcionarios` onde o `cargo` contenha `'dev'` em qualquer posição, ignorando maiúsculas/minúsculas.
3. Execute e verifique que `Dev Backend` e `Dev FullStack` são retornados.

## Dica
Use `WHERE cargo ILIKE '%dev%'`.

## Resultado esperado
```text
nome          | cargo
--------------+--------------
Lucas Alves   | Dev Backend
Camila Torres | Dev FullStack
(2 linhas)
```

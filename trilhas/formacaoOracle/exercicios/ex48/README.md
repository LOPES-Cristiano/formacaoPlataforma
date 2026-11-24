# Exercício 48 — Primeiro Bloco Anônimo PL/SQL (DECLARE / BEGIN / END)

> **Missão 7 — Views, Índices & Introdução ao PL/SQL**

## Objetivo

Escrever seu primeiro bloco anônimo em **PL/SQL** com seções `DECLARE`, `BEGIN` e `END`.

## Conceito (Aprenda antes de codar)

O **PL/SQL** (*Procedural Language/SQL*) é a linguagem procedural nativa do Oracle Database. Ele adiciona variáveis, condicionais, laços e tratamento de exceções diretamente dentro do banco.

Um **bloco anônimo** possui 3 seções:
- `DECLARE` (opcional): declaração de variáveis (ex.: `v_mensagem VARCHAR2(100) := 'Olá PL/SQL';`).
- `BEGIN` (obrigatório): comandos executáveis.
- `END;` (obrigatório): encerramento do bloco.

```sql
DECLARE
  v_bonus NUMBER(10,2) := 500
BEGIN
  DBMS_OUTPUT.PUT_LINE('Bônus calculado: ' || v_bonus)
END;
```

## O que fazer

1. Escreva um bloco anônimo PL/SQL iniciando com `DECLARE`.
2. Declare uma variável `v_mensagem VARCHAR2(100) := 'Oracle PL/SQL ativo!'` e um corpo `BEGIN ... END;` usando `DBMS_OUTPUT.PUT_LINE(v_mensagem)`.

## Dica

No simulador, finalize o bloco inteiro com um único ponto e vírgula ao final do `END;`.

## Resultado esperado

Mensagem de validação Oracle confirmando que o bloco `DECLARE` PL/SQL foi validado e executado com sucesso.

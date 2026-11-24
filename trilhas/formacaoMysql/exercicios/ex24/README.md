# Exercício 24 — Consultar data e hora atuais com CURDATE() e NOW()

## Objetivo
Obter a data corrente e o carimbo completo de data/hora do servidor MySQL em uma única consulta.

## Conceito (Aprenda antes de codar)
No MySQL, `CURDATE()` retorna a data atual (`YYYY-MM-DD`) e `NOW()` retorna data e hora (`YYYY-MM-DD HH:MM:SS`). Ambas podem ser chamadas diretamente no `SELECT`, sem precisar de `FROM`.

## O que fazer
1. Escreva um `SELECT` sem cláusula `FROM`.
2. Chame `CURDATE()` com o alias `data_hoje`.
3. Chame `NOW()` com o alias `data_hora_atual` e execute.

## Dica
Em sistemas reais, `NOW()` é amplamente utilizado em colunas de auditoria como `criado_em` e `atualizado_em`.

## Resultado esperado
```text
data_hoje  | data_hora_atual    
-----------+--------------------
2025-05-20 | 2025-05-20 12:00:00
(1 linha)
```

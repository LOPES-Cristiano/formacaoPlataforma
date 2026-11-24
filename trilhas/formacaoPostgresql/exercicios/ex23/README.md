# Exercício 23 — Simulação de Parcelamento no Catálogo Ativo

## Objetivo
Filtrar apenas produtos ativos e calcular o valor da parcela em 12 vezes arredondado.

## Conceito (Aprenda antes de codar)
Combinar `WHERE`, funções matemáticas e `ORDER BY` permite construir vitrines de e-commerce diretamente no PostgreSQL com regras de negócio centralizadas.

## O que fazer
1. Abra o arquivo `exercicio23.sql`.
2. Consulte `nome`, `preco` e `ROUND(preco / 12, 2)` como `parcela_12x` da tabela `produtos`.
3. Filtre apenas onde `ativo = 1` e ordene por `preco DESC`.

## Dica
A ordem correta das cláusulas SQL é `SELECT ... FROM ... WHERE ... ORDER BY ...`.

## Resultado esperado
```text
nome               | preco | parcela_12x
-------------------+-------+------------
Notebook Pro       | 4500  | 375
Monitor 27 4K      | 1850  | 154.17
Cadeira Ergonômica | 1290  | 107.5
Teclado Mecânico   | 390   | 32.5
Mouse Gamer        | 180   | 15
(5 linhas)
```

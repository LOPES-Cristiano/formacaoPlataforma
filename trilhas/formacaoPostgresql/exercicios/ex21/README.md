# Exercício 21 — Arredondamento Financeiro com ROUND

## Objetivo
Aplicar reajuste percentual de 15% aos preços e arredondar o resultado para 2 casas decimais.

## Conceito (Aprenda antes de codar)
A função `ROUND(valor, casas_decimais)` garante que cálculos de juros, impostos e reajustes retornem valores padronizados com precisão fixa de centavos.

## O que fazer
1. Abra o arquivo `exercicio21.sql`.
2. Consulte `nome`, `preco` e `ROUND(preco * 1.15, 2)` com o alias `preco_reajustado` da tabela `produtos`.
3. Execute e valide os valores arredondados.

## Dica
Use `ROUND(preco * 1.15, 2) AS preco_reajustado`.

## Resultado esperado
```text
nome               | preco | preco_reajustado
-------------------+-------+-----------------
Notebook Pro       | 4500  | 5175
Mouse Gamer        | 180   | 207
Teclado Mecânico   | 390   | 448.5
Monitor 27 4K      | 1850  | 2127.5
Cadeira Ergonômica | 1290  | 1483.5
Headset USB        | 260   | 299
(6 linhas)
```

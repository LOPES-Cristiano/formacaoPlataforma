# Exercício 21 — Arredondar valores decimais com ROUND

## Objetivo
Aplicar 10% de desconto nos produtos e arredondar o preço promocional para 2 casas decimais.

## Conceito (Aprenda antes de codar)
A função `ROUND(numero, casas)` arredonda valores numéricos para a precisão decimal informada, garantindo consistência em cálculos financeiros.

## O que fazer
1. Selecione `nome` e `preco` da tabela `produtos`.
2. Calcule `ROUND(preco * 0.9, 2)` com o alias `preco_com_desconto`.
3. Execute e confira os valores promocionais.

## Dica
Multiplicar por `0.9` aplica diretamente um desconto de 10%.

## Resultado esperado
```text
nome               | preco | preco_com_desconto
-------------------+-------+-------------------
Notebook Pro       | 4500  | 4050              
Mouse Gamer        | 180   | 162               
Teclado Mecânico   | 390   | 351               
Monitor 27 4K      | 1850  | 1665              
Cadeira Ergonômica | 1290  | 1161              
Headset USB        | 260   | 234               
(6 linhas)
```

# Exercício 11 — Combinar múltiplas condições com AND

## Objetivo
Encontrar produtos que estejam ativos (`ativo = 1`) e tenham estoque igual ou superior a `10` unidades.

## Conceito (Aprenda antes de codar)
O operador lógico `AND` exige que todas as condições conectadas sejam verdadeiras simultaneamente para que a linha seja incluída no resultado.

## O que fazer
1. Selecione `nome`, `categoria` e `preco` da tabela `produtos`.
2. Filtre com `WHERE ativo = 1 AND estoque >= 10`.
3. Execute a consulta e verifique os produtos disponíveis com bom estoque.

## Dica
No MySQL, colunas booleanas costumam ser representadas por `TINYINT(1)`, onde `1` indica verdadeiro (ativo) e `0` indica falso (inativo).

## Resultado esperado
```text
nome             | categoria   | preco
-----------------+-------------+------
Notebook Pro     | Informática | 4500 
Mouse Gamer      | Periféricos | 180  
Teclado Mecânico | Periféricos | 390  
(3 linhas)
```

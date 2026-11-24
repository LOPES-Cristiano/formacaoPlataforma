# Exercício 06 — Expressões aritméticas — valor total em estoque

## Objetivo
Calcular o valor financeiro imobilizado em estoque para cada item da tabela `produtos`.

## Conceito (Aprenda antes de codar)
O MySQL permite realizar operações matemáticas (`+`, `-`, `*`, `/`) diretamente na cláusula `SELECT`, criando colunas calculadas em tempo de execução.

## O que fazer
1. Selecione `nome`, `preco` e `estoque` da tabela `produtos`.
2. Adicione a expressão `preco * estoque` com o alias `valor_estoque`.
3. Execute a consulta e observe o valor calculado para cada produto.

## Dica
Sempre dê um alias (`AS valor_estoque`) a colunas calculadas para evitar cabeçalhos confusos com a fórmula bruta.

## Resultado esperado
```text
nome               | preco | estoque | valor_estoque
-------------------+-------+---------+--------------
Notebook Pro       | 4500  | 12      | 54000        
Mouse Gamer        | 180   | 45      | 8100         
Teclado Mecânico   | 390   | 20      | 7800         
Monitor 27 4K      | 1850  | 8       | 14800        
Cadeira Ergonômica | 1290  | 5       | 6450         
Headset USB        | 260   | 0       | 0            
(6 linhas)
```

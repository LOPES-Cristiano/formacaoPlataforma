# Exercício 44 — Remover registros com DELETE e WHERE

## Objetivo
Excluir da tabela `pedidos` os registros cujo status seja `'CANCELADO'` e listar os pedidos restantes.

## Conceito (Aprenda antes de codar)
O comando `DELETE FROM tabela WHERE condicao` remove linhas permanentemente. Assim como no `UPDATE`, omitir o `WHERE` apaga toda a tabela.

## O que fazer
1. Execute `DELETE FROM pedidos WHERE status = 'CANCELADO';`.
2. Em seguida, rode `SELECT id, status, total FROM pedidos;` para validar a remoção.
3. Confirme que 1 linha foi removida e restaram 5 pedidos.

## Dica
Em sistemas corporativos, muitas vezes prefere-se um 'soft delete' (`UPDATE ... SET ativo = 0`) em vez de `DELETE` definitivo para manter histórico.

## Resultado esperado
```text
1 linha removida de 'pedidos'.

id  | status   | total
----+----------+------
101 | PAGO     | 4680 
102 | PAGO     | 390  
103 | PENDENTE | 1850 
104 | PAGO     | 1290 
106 | PAGO     | 180  
(5 linhas)
```

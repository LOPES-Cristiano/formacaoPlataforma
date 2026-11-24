# Exercício 23 — Fallback de colunas com COALESCE

## Objetivo
Retornar o `email` do cliente ou, caso seja nulo, exibir a `cidade` como informação principal de contato.

## Conceito (Aprenda antes de codar)
A função padrão SQL `COALESCE(v1, v2, ...)` percorre a lista de argumentos da esquerda para a direita e retorna o primeiro valor não nulo encontrado.

## O que fazer
1. Selecione `nome` da tabela `clientes`.
2. Use `COALESCE(email, cidade)` com o alias `contato_principal`.
3. Execute e confira que `Diego Rocha` exibe `São Paulo` no lugar de `NULL`.

## Dica
Por fazer parte do padrão ANSI SQL, `COALESCE` funciona de forma idêntica no MySQL, PostgreSQL e Oracle.

## Resultado esperado
```text
nome         | contato_principal
-------------+------------------
Ana Silva    | ana@email.com    
Bruno Costa  | bruno@email.com  
Carla Mendes | carla@email.com  
Diego Rocha  | São Paulo        
Elena Souza  | elena@email.com  
Felipe Lima  | felipe@email.com 
(6 linhas)
```

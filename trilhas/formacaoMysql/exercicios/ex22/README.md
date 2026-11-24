# Exercício 22 — Substituir valores nulos com IFNULL

## Objetivo
Exibir um texto padrão (`sem-email@cadastro.local`) para clientes cujo campo `email` esteja vazio (`NULL`).

## Conceito (Aprenda antes de codar)
A função `IFNULL(expressao, valor_padrao)` é específica do MySQL: se o primeiro argumento for `NULL`, ela retorna o segundo; caso contrário, retorna o valor original.

## O que fazer
1. Selecione `nome` da tabela `clientes`.
2. Adicione `IFNULL(email, 'sem-email@cadastro.local')` com o alias `email_contato`.
3. Execute e observe o tratamento aplicado ao cliente `Diego Rocha`.

## Dica
`IFNULL` aceita exatamente dois argumentos. Para testar três ou mais alternativas, use `COALESCE`.

## Resultado esperado
```text
nome         | email_contato           
-------------+-------------------------
Ana Silva    | ana@email.com           
Bruno Costa  | bruno@email.com         
Carla Mendes | carla@email.com         
Diego Rocha  | sem-email@cadastro.local
Elena Souza  | elena@email.com         
Felipe Lima  | felipe@email.com        
(6 linhas)
```

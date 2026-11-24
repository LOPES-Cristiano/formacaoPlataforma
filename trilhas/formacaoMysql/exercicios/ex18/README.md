# Exercício 18 — Normalizar e-mails em minúsculas com LOWER

## Objetivo
Exibir o nome e o e-mail em letras minúsculas apenas dos clientes que possuem e-mail cadastrado.

## Conceito (Aprenda antes de codar)
A função `LOWER(texto)` converte uma string para caixa baixa. Combiná-la com `WHERE email IS NOT NULL` evita processar registros vazios.

## O que fazer
1. Selecione `nome` e `LOWER(email)` com o alias `email_normalizado`.
2. Consulte a tabela `clientes` filtrando com `WHERE email IS NOT NULL`.
3. Execute e confirme que apenas os 5 clientes com e-mail são retornados.

## Dica
Normalizar e-mails com `LOWER` evita problemas de duplicidade causados por diferenças de maiúsculas e minúsculas.

## Resultado esperado
```text
nome         | email_normalizado
-------------+------------------
Ana Silva    | ana@email.com    
Bruno Costa  | bruno@email.com  
Carla Mendes | carla@email.com  
Elena Souza  | elena@email.com  
Felipe Lima  | felipe@email.com 
(5 linhas)
```

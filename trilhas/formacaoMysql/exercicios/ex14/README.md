# Exercício 14 — Busca textual por padrão com LIKE

## Objetivo
Encontrar todos os funcionários cujo cargo comece com o prefixo `Dev`.

## Conceito (Aprenda antes de codar)
O operador `LIKE` realiza buscas por padrão em colunas de texto. O curinga `%` representa zero ou mais caracteres quaisquer, enquanto `_` representa exatamente um caractere.

## O que fazer
1. Selecione `nome` e `cargo` da tabela `funcionarios`.
2. Adicione `WHERE cargo LIKE 'Dev%'`.
3. Execute e confirme que tanto `Dev Backend` quanto `Dev FullStack` são encontrados.

## Dica
Para buscar uma palavra em qualquer posição do texto, use `%palavra%`.

## Resultado esperado
```text
nome          | cargo        
--------------+--------------
Lucas Alves   | Dev Backend  
Camila Torres | Dev FullStack
(2 linhas)
```

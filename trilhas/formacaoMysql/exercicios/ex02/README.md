# Exercício 02 — Selecionar colunas específicas de produtos

## Objetivo
Extrair apenas as colunas `nome`, `categoria` e `preco` da tabela `produtos`.

## Conceito (Aprenda antes de codar)
Em aplicações reais, raramente precisamos de todas as colunas de uma tabela. Especificar apenas os campos desejados após `SELECT` reduz o tráfego de rede, melhora a performance e deixa o resultado mais limpo.

## O que fazer
1. Liste explicitamente as colunas `nome`, `categoria` e `preco` separadas por vírgula.
2. Defina a origem dos dados com `FROM produtos`.
3. Execute a consulta e verifique que apenas as 3 colunas selecionadas aparecem.

## Dica
A ordem em que você escreve as colunas no `SELECT` define exatamente a ordem das colunas exibidas na tabela de resultado.

## Resultado esperado
```text
nome               | categoria   | preco
-------------------+-------------+------
Notebook Pro       | Informática | 4500 
Mouse Gamer        | Periféricos | 180  
Teclado Mecânico   | Periféricos | 390  
Monitor 27 4K      | Informática | 1850 
Cadeira Ergonômica | Móveis      | 1290 
Headset USB        | Áudio       | 260  
(6 linhas)
```

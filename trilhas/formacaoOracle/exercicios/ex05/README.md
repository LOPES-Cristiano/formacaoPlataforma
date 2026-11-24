# Exercício 05 — Apelidos de Colunas com Aliases (AS)

> **Missão 1 — Fundamentos Oracle SQL & DUAL**

## Objetivo

Renomear cabeçalhos de colunas na saída de uma consulta sobre a tabela `funcionarios` usando `AS`.

## Conceito (Aprenda antes de codar)

**Aliases** (apelidos) alteram o nome exibido no cabeçalho do resultado sem modificar a estrutura física da tabela.

No Oracle SQL, a palavra-chave `AS` é opcional para colunas, mas utilizá-la explicitamente torna o código mais claro e legível para relatórios e integrações:

```sql
SELECT nome AS colaborador, salario AS remuneracao FROM funcionarios;
```

## O que fazer

1. Consulte a tabela `funcionarios`.
2. Exiba `nome` como `funcionario`, `cargo` como `funcao` e `salario` como `salario_mensal`.

## Dica

Use `coluna AS novo_nome` para cada uma das três colunas pedidas.

## Resultado esperado

6 linhas com cabeçalhos `funcionario`, `funcao` e `salario_mensal`.

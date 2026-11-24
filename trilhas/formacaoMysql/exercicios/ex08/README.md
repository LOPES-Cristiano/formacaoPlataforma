# Exercício 08 — Orçamento mensal por departamento

## Objetivo
Dividir o orçamento anual dos departamentos por 12 para obter a previsão mensal de cada área.

## Conceito (Aprenda antes de codar)
O operador de divisão (`/`) no MySQL retorna um número decimal, permitindo converter métricas anuais em médias mensais diretamente no `SELECT`.

## O que fazer
1. Consulte a tabela `departamentos` selecionando `nome` e `orcamento`.
2. Crie a coluna calculada `orcamento / 12` com o alias `orcamento_mensal`.
3. Execute a consulta e analise o orçamento mensal dos 4 departamentos.

## Dica
Use `orcamento / 12 AS orcamento_mensal` para manter a saída clara e pronta para relatórios.

## Resultado esperado
```text
nome       | orcamento | orcamento_mensal
-----------+-----------+-----------------
Engenharia | 250000    | 20833.33        
Dados      | 180000    | 15000           
Produto    | 140000    | 11666.67        
Segurança  | 160000    | 13333.33        
(4 linhas)
```

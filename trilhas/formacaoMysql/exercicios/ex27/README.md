# Exercício 27 — Estatísticas salariais com AVG, MIN e MAX

## Objetivo
Calcular em uma única consulta a média, o menor e o maior salário da tabela `funcionarios`.

## Conceito (Aprenda antes de codar)
Você pode combinar múltiplas funções de agregação (`AVG`, `MIN`, `MAX`, `SUM`, `COUNT`) no mesmo `SELECT` para montar um resumo estatístico completo.

## O que fazer
1. Selecione `AVG(salario) AS media_salarial`.
2. Adicione `MIN(salario) AS menor_salario` e `MAX(salario) AS maior_salario`.
3. Consulte a tabela `funcionarios` e execute.

## Dica
`MIN` e `MAX` também funcionam com colunas de data (ex.: primeira e última admissão).

## Resultado esperado
```text
media_salarial | menor_salario | maior_salario
---------------+---------------+--------------
10200          | 8500          | 12500        
(1 linha)
```

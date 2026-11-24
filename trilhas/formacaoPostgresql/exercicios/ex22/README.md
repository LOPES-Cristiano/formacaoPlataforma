# Exercício 22 — Relatório Formatado de Valor-Hora dos Funcionários

## Objetivo
Combinar funções de texto (`CONCAT`, `UPPER`) e numéricas (`ROUND`) em uma mesma consulta de RH.

## Conceito (Aprenda antes de codar)
Consultas analíticas frequentemente mesclam formatação textual e cálculos numéricos para entregar um payload pronto para exibição em dashboards ou exportações CSV.

## O que fazer
1. Abra o arquivo `exercicio22.sql`.
2. Consulte `CONCAT(UPPER(nome), ' (', cargo, ')')` como `perfil` e `ROUND(salario / 220, 2)` como `valor_hora` da tabela `funcionarios`.
3. Ordene por `valor_hora DESC`.

## Dica
Aninhe `UPPER(nome)` dentro de `CONCAT(...)` e divida `salario / 220` dentro de `ROUND(..., 2)`.

## Resultado esperado
```text
perfil                               | valor_hora
-------------------------------------+-----------
RAFAEL NUNES (DBA Senior)            | 56.82
JULIANA PRADO (Product Manager)      | 50
MARIANA DIAS (Engenheira de Dados)   | 46.36
THIAGO REIS (AppSec Analyst)         | 44.55
CAMILA TORRES (Dev FullStack)        | 41.82
LUCAS ALVES (Dev Backend)            | 38.64
(6 linhas)
```

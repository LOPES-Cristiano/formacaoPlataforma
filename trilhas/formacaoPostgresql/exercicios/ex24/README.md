# Exercício 24 — Relatório Executivo de Clientes Ativos

## Objetivo
Consolidar `UPPER`, `COALESCE`, `CONCAT`, `WHERE` e `ORDER BY` em um relatório pronto para exportação.

## Conceito (Aprenda antes de codar)
Um bom relatório SQL entrega dados limpos, sem nulos inesperados, com padronização visual e ordenação previsível — reduzindo a complexidade no código da aplicação.

## O que fazer
1. Abra o arquivo `exercicio24.sql`.
2. Consulte `UPPER(nome)` como `cliente`, `COALESCE(email, 'PENDENTE')` como `email_contato` e `CONCAT(cidade, ' - ', estado)` como `origem` da tabela `clientes`.
3. Filtre apenas `ativo = 1` e ordene por `cliente ASC`.

## Dica
Use `WHERE ativo = 1 ORDER BY cliente ASC;` após definir os três campos formatados.

## Resultado esperado
```text
cliente      | email_contato    | origem
-------------+------------------+--------------------
ANA SILVA    | ana@email.com    | São Paulo - SP
BRUNO COSTA  | bruno@email.com  | Curitiba - PR
CARLA MENDES | carla@email.com  | Belo Horizonte - MG
ELENA SOUZA  | elena@email.com  | Rio de Janeiro - RJ
FELIPE LIMA  | felipe@email.com | Curitiba - PR
(5 linhas)
```

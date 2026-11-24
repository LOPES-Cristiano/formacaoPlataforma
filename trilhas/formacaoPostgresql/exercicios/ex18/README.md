# Exercício 18 — Padronizando Textos com UPPER e LOWER

## Objetivo
Normalizar a caixa de textos diretamente na consulta usando `UPPER` e `LOWER`.

## Conceito (Aprenda antes de codar)
Funções escalares de texto como `UPPER()` e `LOWER()` transformam strings linha a linha. No PostgreSQL, também são muito usadas em índices funcionais (`CREATE INDEX ON clientes (LOWER(email))`) para buscas case-insensitive ultrarrápidas.

## O que fazer
1. Abra o arquivo `exercicio18.sql`.
2. Consulte `UPPER(nome)` como `nome_maiusculo` e `LOWER(cidade)` como `cidade_minuscula` da tabela `clientes`.
3. Execute e confira a normalização dos textos.

## Dica
Escreva `SELECT UPPER(nome) AS nome_maiusculo, LOWER(cidade) AS cidade_minuscula FROM clientes;`.

## Resultado esperado
```text
nome_maiusculo | cidade_minuscula
---------------+-----------------
ANA SILVA      | são paulo
BRUNO COSTA    | curitiba
CARLA MENDES   | belo horizonte
DIEGO ROCHA    | são paulo
ELENA SOUZA    | rio de janeiro
FELIPE LIMA    | curitiba
(6 linhas)
```

# Exercício 17 — Converter textos para maiúsculas com UPPER

## Objetivo
Padronizar o nome de todos os clientes em letras maiúsculas para geração de etiquetas.

## Conceito (Aprenda antes de codar)
A função escalar `UPPER(texto)` converte todos os caracteres alfabéticos de uma string para caixa alta, sendo muito usada na padronização de relatórios e integrações.

## O que fazer
1. Aplique `UPPER(nome)` com o alias `nome_maiusculo`.
2. Inclua também a coluna `estado` na seleção.
3. Consulte a tabela `clientes` e verifique a transformação.

## Dica
Funções de string no `SELECT` não alteram os dados salvos na tabela — apenas transformam a visualização.

## Resultado esperado
```text
nome_maiusculo | estado
---------------+-------
ANA SILVA      | SP    
BRUNO COSTA    | PR    
CARLA MENDES   | MG    
DIEGO ROCHA    | SP    
ELENA SOUZA    | RJ    
FELIPE LIMA    | PR    
(6 linhas)
```

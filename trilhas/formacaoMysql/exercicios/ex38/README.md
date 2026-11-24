# Exercício 38 — Folha salarial agrupada por nome do departamento

## Objetivo
Combinar `INNER JOIN` e `GROUP BY` para mostrar o total de funcionários e a folha salarial de cada departamento pelo nome.

## Conceito (Aprenda antes de codar)
Unir `JOIN` com `GROUP BY` permite gerar relatórios agregados usando rótulos amigáveis (como o nome do departamento) em vez de códigos numéricos.

## O que fazer
1. Junte `funcionarios f` e `departamentos d` por `f.departamento_id = d.id`.
2. Selecione `d.nome AS departamento`, `COUNT(*) AS qtd_funcionarios` e `SUM(f.salario) AS folha_salarial`.
3. Agrupe por `d.nome` e ordene por `folha_salarial DESC`.

## Dica
Note como este exercício evolui o Exercício 32 trocando `departamento_id` pelo nome real do departamento.

## Resultado esperado
```text
departamento | qtd_funcionarios | folha_salarial
-------------+------------------+---------------
Dados        | 2                | 22700         
Engenharia   | 2                | 17700         
Produto      | 1                | 11000         
Segurança    | 1                | 9800          
(4 linhas)
```

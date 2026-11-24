# Exercício 50 — Desafio Final — Relatório Executivo Integrado

## Objetivo
Integrar `JOIN`, funções MySQL, agregações, `GROUP BY`, `HAVING` e `ORDER BY` em um relatório executivo completo de receita por cliente e folha por departamento.

## Conceito (Aprenda antes de codar)
No dia a dia de dados e engenharia de software, raramente usamos um recurso isolado. Este desafio final combina múltiplas cláusulas e duas consultas complementares no mesmo script para gerar um painel gerencial completo.

## O que fazer
1. Na primeira consulta, junte `clientes c` e `pedidos p` (`status = 'PAGO'`), exibindo `UPPER(c.nome) AS cliente`, `c.estado`, `COUNT(*) AS qtd_pedidos` e `SUM(p.total) AS receita_total`, agrupado por `c.nome, c.estado`, filtrando `HAVING receita_total >= 500` e ordenado por `receita_total DESC`.
2. Na segunda consulta, junte `funcionarios f` e `departamentos d`, exibindo `d.nome AS departamento`, `COUNT(*) AS equipe`, `AVG(f.salario) AS media_salarial` e `SUM(f.salario) AS folha_total`, agrupado por `d.nome` e ordenado por `folha_total DESC`.
3. Execute o script completo e confira os dois quadros executivos gerados.

## Dica
Revise os aliases e a ordem exata das cláusulas (`SELECT` → `FROM` → `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY`) para garantir zero erros.

## Resultado esperado
```text
cliente      | c.estado | qtd_pedidos | receita_total
-------------+----------+-------------+--------------
ANA SILVA    | SP       | 1           | 4680         
CARLA MENDES | MG       | 1           | 1290         
BRUNO COSTA  | PR       | 2           | 570          
(3 linhas)

departamento | equipe | media_salarial | folha_total
-------------+--------+----------------+------------
Dados        | 2      | 11350          | 22700      
Engenharia   | 2      | 8850           | 17700      
Produto      | 1      | 11000          | 11000      
Segurança    | 1      | 9800           | 9800       
(4 linhas)
```

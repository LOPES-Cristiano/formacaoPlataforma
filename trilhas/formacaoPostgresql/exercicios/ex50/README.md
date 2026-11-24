# Exercício 50 — Analisando Planos de Execução com EXPLAIN ANALYZE

## Objetivo
Inspecionar o plano de execução de uma consulta com `EXPLAIN ANALYZE` para diagnosticar gargalos de performance.

## Conceito (Aprenda antes de codar)
No **PostgreSQL**, `EXPLAIN` mostra o plano estimado pelo otimizador (como *Seq Scan*, *Index Scan*, *Hash Join*), enquanto `EXPLAIN ANALYZE` executa a consulta de fato e exibe os tempos reais e a quantidade de linhas processadas em cada nó — ferramenta indispensável de *query tuning*.

## O que fazer
1. Abra o arquivo `exercicio50.sql`.
2. Escreva `EXPLAIN ANALYZE` antes de um `SELECT` que una `clientes c` e `pedidos p` (`INNER JOIN` em `c.id = p.cliente_id`) filtrando `WHERE p.status = 'PAGO'`.
3. Execute e valide o comando de análise de plano no simulador.

## Dica
Use `EXPLAIN ANALYZE SELECT c.nome, p.total FROM clientes c INNER JOIN pedidos p ON c.id = p.cliente_id WHERE p.status = 'PAGO';`.

## Resultado esperado
```text
[POSTGRESQL] Comando EXPLAIN ANALYZE validado e executado com sucesso.
```

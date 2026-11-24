# Exercício 06 — Replicação de Banco (Primary & Read Replicas)

## Objetivo

Implementar o roteamento **Read/Write Splitting** enviando escritas (`WRITE`) ao banco **Primary** e leituras (`READ`) em Round-Robin para **Read Replicas**, respeitando o caso especial de **Read-Your-Own-Writes**.

## Conceito

Na maioria das aplicações, 80% a 95% das queries são leituras. Separar o banco em **1 Primary (escritas)** e **N Read Replicas (leituras)** multiplica a vazão. Porém, replicação assíncrona tem **lag**: logo após o usuário editar seu próprio perfil, devemos ler do Primary para evitar dados desatualizados.

## O que fazer

1. Complete `rotearQuery(operacao, exigirConsistenciaForte)`.
2. Se `operacao === 'WRITE'` ou `exigirConsistenciaForte === true`, retorne `'db-primary'`.
3. Para `'READ'` comum, faça Round-Robin no array `replicas` (`['replica-1', 'replica-2']`).

## Dica

Mantenha `let idx = 0;` fora da função. Para leitura eventual: `const destino = replicas[idx % replicas.length]; idx++; return destino;`.

## Resultado esperado

```text
WRITE (forte) -> db-primary
READ (eventual) -> replica-1
READ (eventual) -> replica-2
READ (forte) -> db-primary
READ (eventual) -> replica-1
```

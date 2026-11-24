#!/usr/bin/env bash
# Exercício 21 — Busca Avançada com find por Extensão e Tamanho

# Ambiente de exemplo (não altere)
mkdir -p ./projeto/api ./projeto/worker
printf "ok\n" > ./projeto/api/debug.log
printf "2026-05-01 GET /api/v1/orders 200 OK 14ms user=ana\n2026-05-01 POST /api/v1/pay 201\n" > ./projeto/api/access.log
printf "2026-05-01 ERROR timeout connecting to postgres replica-01 after 5000ms\n" > ./projeto/worker/error.log
printf "notas\n" > ./projeto/api/readme.txt

# TODO: Imprima "=== TODOS OS LOGS ===" e liste todos os .log em ./projeto ordenados

# TODO: Imprima "=== LOGS GRANDES (>50B) ===" e liste os .log maiores que 50 bytes ordenados

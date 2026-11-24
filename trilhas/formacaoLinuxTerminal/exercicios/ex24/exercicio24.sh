#!/usr/bin/env bash
# Exercício 24 — Agregação e Soma de Colunas com awk

cat << 'EOF' > custos.csv
servico,ambiente,custo_usd
api-core,prod,200
db-primary,prod,150
api-core,staging,50
worker-dev,dev,30
EOF

# TODO: Use awk -F',' para somar todos os custos (NR > 1) e os custos de prod, imprimindo no bloco END

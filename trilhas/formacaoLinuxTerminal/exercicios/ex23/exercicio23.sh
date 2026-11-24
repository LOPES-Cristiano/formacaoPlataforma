#!/usr/bin/env bash
# Exercício 23 — Extração e Normalização em CSV com cut e tr

cat << 'EOF' > servicos.csv
id,nome,ambiente,porta
1,auth-api,prod,8080
2,billing-api,prod,8081
3,search-worker,staging,9000
EOF

# TODO: Pule o cabeçalho, extraia colunas 2 e 3 com cut, troque ',' por ':' e converta para maiúsculas com tr

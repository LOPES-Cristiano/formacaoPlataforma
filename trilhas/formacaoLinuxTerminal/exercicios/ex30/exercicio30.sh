#!/usr/bin/env bash
# Exercício 30 — Auditoria Completa de Logs de Acesso

cat << 'EOF' > access.log
10.0.0.1 GET /health 200
203.0.113.9 POST /login 401
203.0.113.9 POST /login 401
10.0.0.2 GET /orders 500
203.0.113.9 GET /admin 403
10.0.0.3 GET /products 200
10.0.0.2 POST /checkout 502
EOF

# TODO: Calcule TOTAL (total de linhas de access.log)

# TODO: Calcule ERROS_5XX (linhas onde $4 >= 500)

# TODO: Encontre o IP com mais status 401 ou 403 e sua contagem

# TODO: Imprima o relatório completo no formato esperado

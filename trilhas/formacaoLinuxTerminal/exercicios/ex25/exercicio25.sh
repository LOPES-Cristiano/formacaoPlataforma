#!/usr/bin/env bash
# Exercício 25 — Substituição em Lote com sed

cat << 'EOF' > app.conf
ENV=staging
API_URL=http://api.empresa.com
AUTH_URL=http://auth.empresa.com
EOF

# TODO: Use sed para trocar http:// por https:// e ENV=staging por ENV=production, salvando em app.prod.conf

# TODO: Exiba o conteúdo de app.prod.conf

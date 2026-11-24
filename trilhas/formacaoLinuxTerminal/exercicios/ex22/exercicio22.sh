#!/usr/bin/env bash
# Exercício 22 — Ranking de IPs com sort | uniq -c

cat << 'EOF' > ips.txt
10.0.0.5
192.168.1.10
10.0.0.5
172.16.0.2
10.0.0.5
192.168.1.10
10.0.0.5
EOF

echo "=== TOP 2 IPS ==="
# TODO: Monte o pipeline sort | uniq -c | sort -rn | head -n 2 | awk para exibir "<ip>: <qtd> requisicoes"

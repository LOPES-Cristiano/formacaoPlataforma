#!/usr/bin/env bash
# Exercício 29 — Script de Backup Automatizado com Timestamp

# Ambiente de exemplo (não altere)
mkdir -p dados_app
echo "db=postgres" > dados_app/config.ini
echo "user=admin" > dados_app/users.csv
BACKUP_TS="20260501_120000"

# TODO: Crie a pasta backups/, monte ARQUIVO="backups/dados_${BACKUP_TS}.tar.gz" e compacte dados_app com tar -czf

# TODO: Verifique se $ARQUIVO existe, imprima "Backup criado: $ARQUIVO" e "Arquivos no pacote: <qtd>"

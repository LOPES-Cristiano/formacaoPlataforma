mkdir -p archive
cp producao.log archive/producao.bak
chmod 600 archive/producao.bak
TOTAL=$(wc -l producao.log)
ERROS=$(grep -c "ERROR" producao.log)
echo "=== RELATORIO DE LOGS ==="
echo "Total de eventos: $TOTAL"
echo "Total de erros: $ERROS"
echo "Backup: $(stat -c "%a %n" archive/producao.bak)"

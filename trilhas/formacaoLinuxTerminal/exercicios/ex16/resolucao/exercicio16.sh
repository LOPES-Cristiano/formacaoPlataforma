grep "OK" status.txt > out.tmp && echo "Sistema saudavel"
grep "CRITICO" status.txt > out.tmp || echo "Nenhum erro critico"

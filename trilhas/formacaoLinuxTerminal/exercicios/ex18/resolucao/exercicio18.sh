for arq in *.log; do
  LINHAS=$(wc -l "$arq")
  echo "$arq: $LINHAS linhas"
done

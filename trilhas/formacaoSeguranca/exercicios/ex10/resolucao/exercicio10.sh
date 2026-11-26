if grep ".env" .gitignore > tmp.out; then
  echo "OK: .env protegido"
else
  echo "ALERTA: .env exposto"
fi

if grep ".pem" .gitignore > tmp.out; then
  echo "OK: *.pem protegido"
else
  echo "ALERTA: *.pem exposto"
fi

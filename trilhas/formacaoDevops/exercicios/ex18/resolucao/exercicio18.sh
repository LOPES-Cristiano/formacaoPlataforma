if [ -f "Dockerfile" ]; then
  echo "OK: Dockerfile"
else
  echo "ERRO: Dockerfile ausente"
  exit 1
fi

if [ -f "dist/server.js" ]; then
  echo "OK: dist/server.js"
else
  echo "ERRO: build ausente"
  exit 1
fi

echo "PRE-DEPLOY APROVADO"

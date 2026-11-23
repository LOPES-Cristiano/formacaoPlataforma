if [ -f ".env" ]; then
  echo "Config encontrada"
else
  echo "Config ausente"
fi

if [ -d "dist" ]; then
  echo "Build pronto"
else
  echo "Build pendente"
fi

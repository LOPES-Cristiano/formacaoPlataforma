# Exercício 08 — Encontrando Arquivos com find

## 🎯 Objetivo
Localizar arquivos específicos em subpastas usando `find` por nome e tipo.

## 📖 Conceito (Aprenda antes de codar)
Quando um projeto tem dezenas de pastas, `find` encontra tudo rapidamente:
- `find . -type f` lista apenas **arquivos** (`f` = file, `d` = directory).
- `find . -name "*.log"` busca por padrão de nome em todas as subpastas.

## 📝 O que fazer
Abra o arquivo `exercicio08.sh` e complete os `# TODO:`:
1. Liste todos os arquivos `.log` a partir do diretório atual (`.`) usando `find . -type f -name "*.log"`.

## 💡 Dica
Sempre coloque o padrão com asterisco entre aspas (`"*.log"`) para o shell não expandir antes do `find`.

## ✅ Resultado esperado
```text
./api/error.log
./worker/jobs.log
```

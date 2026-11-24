# Exercício 23 — Extração e Normalização em CSV com `cut` e `tr`

## 🎯 Objetivo
Extrair colunas específicas de um arquivo CSV usando `cut` e padronizar caixa/separadores com `tr`.

## 📖 Conceito (Aprenda antes de codar)
`cut` e `tr` são ferramentas ultrarrápidas para processar dados tabulares no terminal:
- `tail -n +2 arquivo.csv` pula a linha de cabeçalho.
- `cut -d',' -f2,3` usa vírgula como delimitador (`-d`) e extrai as colunas 2 e 3 (`-f`).
- `tr '[:lower:]' '[:upper:]'` converte texto para maiúsculas; `tr ',' ' '` substitui caracteres.

## 📝 O que fazer
Abra o arquivo `exercicio23.sh` e complete os `# TODO:`:
1. Ignore o cabeçalho de `servicos.csv` com `tail -n +2`.
2. Extraia as colunas `nome` (2) e `ambiente` (3) usando `cut -d',' -f2,3`.
3. Converta a vírgula para ` -> ` (ou espaço) e transforme tudo em MAIÚSCULAS usando `tr`.
   - Dica exata para o formato: substitua `,` por `:` com `tr ',' ':'` e converta para maiúsculas com `tr '[:lower:]' '[:upper:]'`.

## 💡 Dica
`tail -n +2 servicos.csv | cut -d',' -f2,3 | tr ',' ':' | tr '[:lower:]' '[:upper:]'`

## ✅ Resultado esperado
```text
AUTH-API:PROD
BILLING-API:PROD
SEARCH-WORKER:STAGING
```

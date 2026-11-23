# Exercício 15 — Variáveis, export e Aspas Simples vs Duplas

## 🎯 Objetivo
Dominar a criação de variáveis em Bash e entender a diferença crítica entre `'...'` e `"..."`.

## 📖 Conceito (Aprenda antes de codar)
- **Sem espaços ao redor do `=`:** `APP="api"` (nunca `APP = "api"`).
- **Aspas duplas `"..."`** expandem variáveis: `echo "App: $APP"` → `App: api`.
- **Aspas simples `'...'`** mantêm tudo literal: `echo 'App: $APP'` → `App: $APP`.

## 📝 O que fazer
Abra o arquivo `exercicio15.sh` e complete os `# TODO:`:
1. Defina `APP="pagamentos"` e `AMBIENTE="producao"`.
2. Exporte `AMBIENTE` com `export AMBIENTE`.
3. Imprima com aspas duplas: `Servico: $APP ($AMBIENTE)`.
4. Imprima com aspas simples: `Literal: $APP`.

## 💡 Dica
Lembre-se de não colocar espaço antes nem depois do `=` na atribuição.

## ✅ Resultado esperado
```text
Servico: pagamentos (producao)
Literal: $APP
```

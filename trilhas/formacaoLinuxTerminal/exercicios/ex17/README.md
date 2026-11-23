# Exercício 17 — Condicionais em Bash (if / else / fi)

## 🎯 Objetivo
Tomar decisões em scripts verificando se arquivos e pastas existem no sistema.

## 📖 Conceito (Aprenda antes de codar)
Em Bash, testamos condições com `[ ... ]`:
- `[ -f arquivo ]` verifica se é um **arquivo** existente.
- `[ -d pasta ]` verifica se é um **diretório** existente.
- Atenção aos espaços obrigatórios dentro dos colchetes: `[ -f ".env" ]`.

## 📝 O que fazer
Abra o arquivo `exercicio17.sh` e complete os `# TODO:`:
1. Verifique com `if [ -f ".env" ]; then` se `.env` existe; se sim, imprima `Config encontrada`, senão `Config ausente`.
2. Verifique com `if [ -d "dist" ]; then` se a pasta `dist` existe; se sim, imprima `Build pronto`, senão `Build pendente`.

## 💡 Dica
Feche cada bloco `if` com `fi`.

## ✅ Resultado esperado
```text
Config encontrada
Build pendente
```

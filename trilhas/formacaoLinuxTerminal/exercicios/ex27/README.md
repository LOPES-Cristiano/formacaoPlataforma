# Exercício 27 — Funções em Bash com Código de Retorno (`return`)

## 🎯 Objetivo
Criar funções reutilizáveis em Bash que validam entradas, retornam códigos de status (`0` = sucesso, `1` = erro) e são usadas em estruturas condicionais `if`.

## 📖 Conceito (Aprenda antes de codar)
Em Bash, funções comunicam sucesso ou falha via **exit status** (`return 0` para sucesso, `return 1` para erro), usando variáveis locais com `local` para não poluir o escopo global:
```bash
validar_porta() {
  local porta="$1"
  if [[ "$porta" =~ ^[0-9]+$ ]] && (( porta >= 1 && porta <= 65535 )); then
    return 0
  fi
  return 1
}
```

## 📝 O que fazer
Abra o arquivo `exercicio27.sh` e complete os `# TODO:`:
1. Implemente a função `validar_porta()` que retorna `0` se `$1` for numérico entre `1` e `65535`, e `1` caso contrário.
2. Percorra a lista `80 443 70000 abc` usando um loop `for`.
3. Para cada valor, imprima `Porta <p>: VALIDA` ou `Porta <p>: INVALIDA` conforme o retorno da função.

## 💡 Dica
Use `if validar_porta "$p"; then ... else ... fi` diretamente — não precisa comparar `$?` manualmente!

## ✅ Resultado esperado
```text
Porta 80: VALIDA
Porta 443: VALIDA
Porta 70000: INVALIDA
Porta abc: INVALIDA
```

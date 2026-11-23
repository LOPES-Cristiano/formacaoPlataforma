# Exercício 16 — Códigos de Saída ($?) e Encadeamento (&& / ||)

## 🎯 Objetivo
Controlar fluxos de automação reagindo ao sucesso (`0`) ou falha (`!= 0`) de comandos.

## 📖 Conceito (Aprenda antes de codar)
Todo comando no Linux devolve um **exit code** guardado em `$?`:
- `0` = sucesso | diferente de `0` = erro.
- `cmd1 && cmd2` só roda `cmd2` se `cmd1` der **sucesso**.
- `cmd1 || cmd2` só roda `cmd2` se `cmd1` **falhar** (ótimo para fallback!).

## 📝 O que fazer
Abra o arquivo `exercicio16.sh` e complete os `# TODO:`:
1. Use `grep -i "OK" status.txt > /dev/null` (ou apenas `grep "OK" status.txt`) encadeado com `&& echo "Sistema saudavel"`.
2. Tente buscar `"CRITICO"` em `status.txt` encadeado com `|| echo "Nenhum erro critico"`.

## 💡 Dica
Para evitar imprimir a linha do `grep`, você pode redirecionar ou usar `[ -f status.txt ] && echo "Sistema saudavel"`. Aqui, use `grep "OK" status.txt > out.tmp && echo "Sistema saudavel"`.

## ✅ Resultado esperado
```text
Sistema saudavel
Nenhum erro critico
```

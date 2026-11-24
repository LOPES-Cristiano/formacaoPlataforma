#!/usr/bin/env bash
# Exercício 27 — Funções em Bash com Código de Retorno

validar_porta() {
  local porta="$1"
  # TODO: Retorne 0 se porta for apenas dígitos e estiver entre 1 e 65535; senão retorne 1
  return 1
}

for p in 80 443 70000 abc; do
  # TODO: Chame validar_porta "$p" e imprima "Porta $p: VALIDA" ou "Porta $p: INVALIDA"
  :
done

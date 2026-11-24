#!/usr/bin/env bash
# Exercício 28 — Tratamento de Argumentos CLI ($1, $2, $#)

deploy_cli() {
  # TODO: Verifique se $# -lt 2; se sim, imprima "ERRO: informe <servico> <versao>" e retorne 1
  # TODO: Caso contrário, imprima "Deploy iniciado: $1@$2" e retorne 0
  :
}

deploy_cli "api-users"
deploy_cli "api-users" "v2.4.0"

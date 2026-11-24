# Exercício 28 — Tratamento de Argumentos CLI (`$1`, `$2`, `$#`)

## 🎯 Objetivo
Validar quantidade e valores de argumentos passados na linha de comando (`$#`, `$1`, `$2`) e exibir mensagem de uso correta quando faltarem parâmetros.

## 📖 Conceito (Aprenda antes de codar)
Scripts profissionais nunca assumem que o usuário passou os argumentos certos:
- `$#` contém o número de argumentos recebidos.
- `$1`, `$2` são o primeiro e segundo argumentos posicionais.
- Se `$# -lt 2`, exibimos `Uso: ...` e retornamos erro (`exit 1` ou `return 1`).

## 📝 O que fazer
Abra o arquivo `exercicio28.sh` e complete os `# TODO:`:
1. Implemente a função `deploy_cli()` que simula o entrypoint de um CLI recebendo `"$@"`.
2. Se `$# -lt 2`, imprima `ERRO: informe <servico> <versao>` e retorne `1`.
3. Caso contrário, imprima `Deploy iniciado: $1@$2` e retorne `0`.
4. Teste chamando `deploy_cli "api-users"` (deve falhar) e `deploy_cli "api-users" "v2.4.0"` (deve suceder).

## 💡 Dica
Use `if [ "$#" -lt 2 ]; then ... return 1; fi` dentro de `deploy_cli()`.

## ✅ Resultado esperado
```text
ERRO: informe <servico> <versao>
Deploy iniciado: api-users@v2.4.0
```

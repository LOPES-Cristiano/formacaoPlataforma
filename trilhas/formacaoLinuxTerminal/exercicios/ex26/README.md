# Exercício 26 — Variáveis de Ambiente, `export` e Valores Padrão

## 🎯 Objetivo
Entender a diferença entre variáveis locais de shell e variáveis exportadas (`export`) para subprocessos, além de aplicar fallback com `${VAR:-default}`.

## 📖 Conceito (Aprenda antes de codar)
- Uma variável simples (`APP_ENV="prod"`) só existe no shell atual.
- Com `export APP_ENV="prod"`, processos filhos (como scripts, Node.js ou Python) herdam essa variável.
- A expansão `${PORTA:-3000}` retorna o valor de `PORTA` se estiver definida e não vazia, ou `3000` como padrão seguro.

## 📝 O que fazer
Abra o arquivo `exercicio26.sh` e complete os `# TODO:`:
1. Exporte `APP_NAME="pagamentos"` e `APP_ENV="production"`.
2. Defina `PORTA_EFETIVA="${APP_PORT:-8080}"` (sem definir `APP_PORT`, para testar o valor padrão).
3. Execute um subprocesso `bash -c '...'` que imprima `Servico: $APP_NAME | Ambiente: $APP_ENV`.
4. Imprima `Porta efetiva: $PORTA_EFETIVA`.

## 💡 Dica
Use aspas simples em `bash -c 'echo "Servico: $APP_NAME | Ambiente: $APP_ENV"'` para garantir que a expansão aconteça **dentro** do subprocesso filho.

## ✅ Resultado esperado
```text
Servico: pagamentos | Ambiente: production
Porta efetiva: 8080
```

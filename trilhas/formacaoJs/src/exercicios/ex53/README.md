# Exercício 53 — Controle com `break` e `continue`

## 🎯 Objetivo
Refinar o fluxo interno de um laço pulando registros inválidos com `continue` e interrompendo o processamento imediatamente em falhas críticas com `break`.

## 📖 Conceito (Aprenda antes de codar)
Dentro de um laço, nem toda iteração precisa ir até a última linha do bloco, e nem toda coleção precisa ser lida até o fim. A instrução `continue` descarta apenas a volta atual e salta direto para a próxima iteração do laço — perfeita para higienizar linhas vazias, comentários ou dados descartáveis sem aninhar vários blocos `else`.

Já a instrução `break` encerra o laço **inteiro** imediatamente, transferindo a execução para a primeira linha após o fechamento `}`. Ela é essencial quando já encontramos o item procurado ou quando detectamos um erro fatal que impede o processamento seguro dos itens restantes.

```js
for (const evento of fila) {
  if (evento === "") continue; // pula ruído e vai ao próximo item
  if (evento === "ERRO_CRITICO") break; // aborta o laço inteiro na hora
  console.log("Evento valido:", evento);
}
```

## 📝 O que fazer
1. Percorra o array `logs` fornecido mantendo dois contadores iniciados em zero: `processados` e `ignorados`.
2. Se a linha limpa com `.trim()` for vazia (`linha.trim() === ""`), incremente `ignorados` e use `continue` para pular o restante da iteração.
3. Se a linha começar com `"FATAL:"` (`.startsWith("FATAL:")`), imprima `Alerta critico -> <linha>` e encerre o laço imediatamente com `break`.
4. Para as demais linhas válidas, incremente `processados` e imprima `Processando -> <linha>`. Ao final, imprima `Resumo: X processados | Y ignorados`.

## 💡 Dica
Posicione o incremento `ignorados++` **antes** do `continue`! Tudo o que estiver escrito depois de `continue` ou `break` no mesmo bloco torna-se código morto (*unreachable code*) e jamais será executado.

## ✅ Resultado esperado
```text
Processando -> INFO: Servidor iniciado
Processando -> WARN: Latencia elevada
Processando -> INFO: Backup agendado
Alerta critico -> FATAL: Falha de conexao com o banco
Resumo: 3 processados | 2 ignorados
```

# Exercício 05 — Pegadinha #2 (Caça-Bug) — Renderizando Listas e Por Que `key={index}` Quebra Estado ao Reordenar

## 🎯 Objetivo
Vivenciar como o algoritmo de reconciliação do React associa o estado interno de cada item à sua `key`, entendendo por que `key={index}` embaralha inputs quando uma lista é ordenada, invertida ou recebe itens no topo.

## 📖 Conceito (Aprenda antes de codar)
Quando você renderiza uma lista com `.map()`, o React precisa saber **qual componente de antes corresponde a qual item de agora**. Ele usa a prop `key` como carteira de identidade de cada elemento.

Se você usa `key={index}`:
1. Na renderização inicial, `PR #101` está no índice `0` (`key="0"`). Você digita `"Falta teste unitário"` no input interno dessa linha.
2. Um novo `PR #999 (Urgente)` entra **no topo** da lista (índice `0`).
3. O React olha para `key="0"` e pensa: *"A linha `key="0"` continua aqui! Só mudou o título de PR #101 para PR #999, então vou reaproveitar o `<input>` que já estava em `key="0"`!"*
4. **Catástrofe**: seu comentário `"Falta teste unitário"` fica grudado no PR errado!

```tsx
// ❌ PROIBIDO em listas dinâmicas: key={index} amarra o estado à posição da fila!
{pullRequests.map((pr, index) => (
  <PullRequestRow key={index} pr={pr} />
))}

// ✅ CORRETO: key estável e única vinda do domínio (pr.id) + ordenação imutável (.toSorted)
{pullRequests
  .toSorted((a, b) => b.priority - a.priority)
  .map((pr) => (
    <PullRequestRow key={pr.id} pr={pr} />
  ))}
```

## 📝 O que fazer
1. Primeiro reproduza o bug no preview: digite uma nota de revisão na primeira linha, clique em **"Inserir PR Urgente no Topo"** e veja sua nota ficar presa na linha errada!
2. No `script.js`, localize `getItemKey(pr, index)` (`// TODO 1`) e retorne `pr.id` em vez de `String(index)`.
3. Em `sortByPriority()` e `reverseQueue()` (`// TODO 2`), use os métodos imutáveis modernos `pullRequests.toSorted((a, b) => b.priority - a.priority)` e `pullRequests.toReversed()`.

## 💡 Dica
Também **nunca** use `key={Math.random()}` ou `key={crypto.randomUUID()}` *dentro do render*! Gerar uma `key` nova a cada render destrói e recria todos os nós do DOM do zero em toda atualização, perdendo foco do teclado e performance. O ID deve nascer junto com o dado!

## ✅ Resultado esperado
Após trocar `getItemKey` para `pr.id`, qualquer nota digitada nos campos `<input>` ou marcação de aprovação viajará fielmente junto com o seu respectivo Pull Request ao inserir itens no topo, inverter a fila ou ordenar por prioridade.

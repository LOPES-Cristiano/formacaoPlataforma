# Exercício 59 — Arrays — Índices, `.at(-1)`, `push`/`pop` e `shift`/`unshift`

## 🎯 Objetivo
Manipular extremidades de um array com `push`, `pop`, `unshift` e `shift`, além de consultar posições finais com elegância usando `.at(-1)`.

## 📖 Conceito (Aprenda antes de codar)
Em JavaScript, arrays são listas ordenadas indexadas a partir de `0`. Para ler o primeiro item usamos `lista[0]`, mas tentar `lista[-1]` (como em Python) retorna `undefined`, pois `-1` seria procurado como chave literal `"-1"`. O método moderno `lista.at(-1)` resolve isso com clareza, lendo o último elemento sem precisar repetir `lista[lista.length - 1]` (`.at(-2)` lê o penúltimo, e assim por diante).

Para adicionar e remover itens nas pontas do array, existem dois pares simétricos de métodos **mutáveis** (que alteram o próprio array):
- **Final do array ($O(1)$, rápido)**: `push(item)` adiciona no fim e `pop()` remove e retorna o último item.
- **Início do array ($O(N)$, desloca índices)**: `unshift(item)` adiciona no início e `shift()` remove e retorna o primeiro item.

```js
const fila = ["A", "B"];
fila.push("C");          // ["A", "B", "C"]
fila.unshift("URGENTE"); // ["URGENTE", "A", "B", "C"]
const prox = fila.shift(); // "URGENTE"
const ult = fila.at(-1);   // "C"
```

## 📝 O que fazer
1. Partindo de `const fila = ["T-101", "T-102", "T-103"]`, imprima `Primeiro: T-101 | Ultimo: T-103` usando `fila[0]` e `fila.at(-1)`.
2. Adicione `"T-104"` e `"T-105"` ao **final** da fila com `push`, e insira `"VIP-01"` no **início** da fila com `unshift`.
3. Atenda (remova) o primeiro chamado da fila com `shift()` guardando em `atendidoInicio`, e cancele (remova) o último chamado com `pop()` guardando em `canceladoFim`.
4. Imprima `Atendido no inicio: VIP-01`, `Cancelado no fim: T-105` e `Fila restante (4): T-101, T-102, T-103, T-104`.

## 💡 Dica
Lembre-se da diferença entre o que o método **retorna** e o efeito no array: `push` e `unshift` retornam o **novo tamanho (`length`)** do array (não o array!), enquanto `pop` e `shift` retornam o **elemento removido** (ou `undefined` se o array estiver vazio).

## ✅ Resultado esperado
```text
Primeiro: T-101 | Ultimo: T-103
Atendido no inicio: VIP-01
Cancelado no fim: T-105
Fila restante (4): T-101, T-102, T-103, T-104
```

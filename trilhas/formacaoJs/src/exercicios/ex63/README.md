# Exercício 63 — Buscando e Validando com `.find()`, `.includes()`, `.some()` e `.every()`

## 🎯 Objetivo
Escolher o método de consulta e validação ideal para localizar objetos únicos, checar valores primitivos e testar regras em coleções com curto-circuito.

## 📖 Conceito (Aprenda antes de codar)
Em vez de escrever laços manuais com `let encontrado = false`, os arrays do JavaScript oferecem quatro métodos expressivos que **param de percorrer assim que a resposta já está decidida** (curto-circuito):

- `array.includes(valor)`: verifica igualdade direta de valores primitivos (como strings ou números) e retorna `boolean`.
- `array.find(predicado)`: retorna o **primeiro elemento** (objeto ou valor) que satisfaz a condição, ou `undefined` caso nenhum atenda.
- `array.some(predicado)`: retorna `true` se **pelo menos um** elemento satisfizer a condição (equivalente ao `OR` lógico).
- `array.every(predicado)`: retorna `true` somente se **todos** os elementos satisfizerem a condição (equivalente ao `AND` lógico).

```js
const contas = [{ id: 1, ativa: true }, { id: 2, ativa: false }];
const conta2 = contas.find((c) => c.id === 2);     // { id: 2, ativa: false }
const algumaInativa = contas.some((c) => !c.ativa); // true
const todasAtivas = contas.every((c) => c.ativa);   // false
```

## 📝 O que fazer
1. Em `permissoes`, use `.includes("EXPORTAR")` e `.includes("EXCLUIR")` para imprimir `Pode exportar: true | Pode excluir: false`.
2. Em `usuarios`, use `.find()` para buscar o usuário `id === 102` e também o `id === 999`. Imprima `Busca 102: Diego` e, usando encadeamento opcional + coalescência nula (`?.nome ?? "Nao encontrado"`), imprima `Busca 999: Nao encontrado`.
3. Use `.some()` para verificar se existe algum usuário com `bloqueado === true` e `.every()` para verificar se todos possuem `mfaAtivo === true`.
4. Imprima `Algum bloqueado: true | Todos com MFA: true`.

## 💡 Dica
Cuidado para não confundir `.filter()` com `.find()`! `.filter()` sempre devolve um **array** (mesmo vazio `[]`, que é *truthy* num `if`!), enquanto `.find()` devolve o **próprio objeto** ou `undefined`. E atenção: `[].every(...)` em um array vazio retorna `true` por definição matemática (*vacuous truth*)!

## ✅ Resultado esperado
```text
Pode exportar: true | Pode excluir: false
Busca 102: Diego
Busca 999: Nao encontrado
Algum bloqueado: true | Todos com MFA: true
```

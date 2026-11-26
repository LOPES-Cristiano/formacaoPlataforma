# Exercício 28 — *Nullish Coalescing* (`??`) — Fallback Apenas para `null` e `undefined`

## 🎯 Objetivo
Adotar o operador de coalescência nula (`??`) do ES2020 para definir valores padrão com segurança cirúrgica apenas quando um dado for `null` ou `undefined`.

## 📖 Conceito (Aprenda antes de codar)
Depois de ver o trabalho manual que deu testar `x !== undefined && x !== null` no exercício anterior, você vai adorar o operador ***Nullish Coalescing* (`??`)**, introduzido oficialmente no ES2020 justamente para aposentar o uso indevido do `||` em valores padrão!

Em JavaScript, chamamos de ***Nullish* (nulos/ausentes)** exclusivamente os dois primitivos de ausência: **`null` e `undefined`**. Quando você escreve `entrada ?? padrao`, o motor V8 executa internamente a exata lógica:
- Se `entrada` for `null` ou `undefined`, avalia e retorna `padrao`.
- Para **qualquer outro valor** — incluindo `0`, `-0`, `0n`, `false` e `""` — devolve `entrada` intacta!

Por segurança gramatical, o comitê TC39 proibiu misturar `??` diretamente com `&&` ou `||` na mesma expressão sem parênteses (`a || b ?? c` lança `SyntaxError`), obrigando você a deixar explícita sua intenção com `(a || b) ?? c`.

```javascript
// Cenário análogo: configurações de um jogo onde 0 vidas e som=false são legítimos
const estadoSalvo = { vidasRestantes: 0, musicaAtiva: false, apelido: null };

console.log(estadoSalvo.vidasRestantes ?? 3); // 0 (preservado!)
console.log(estadoSalvo.musicaAtiva ?? true); // false (preservado!)
console.log(estadoSalvo.apelido ?? "Jogador 1"); // "Jogador 1" (era null!)
```

## 📝 O que fazer
1. Dadas as constantes `estoqueAtual = 0`, `notificacoesAtivas = false`, `apelido = null` e `limiteTentativas = undefined`, aplique o operador `??` em cada uma.
2. Use os respectivos padrões: `10` para estoque, `true` para notificações, `"Visitante"` para apelido e `3` para tentativas.
3. Imprima os quatro resultados comprovando que `0` e `false` foram respeitados enquanto `null` e `undefined` receberam o fallback.

## 💡 Dica
Cuidado com um único caso em que `??` não protege: `NaN` **não é** *nullish* (`NaN ?? 0` continua retornando `NaN`!). Se o valor veio de um `Number(input)` que pode falhar, valide antes com `Number.isNaN()`.

## ✅ Resultado esperado
```text
Estoque considerado: 0
Notificações ativas: false
Apelido exibido: Visitante
Limite de tentativas: 3
```

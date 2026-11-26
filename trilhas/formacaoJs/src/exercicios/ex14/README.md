# Exercício 14 — Pegadinha #1 (Caça-Bug) — Auto-Boxing vs `new Boolean(false)` Objeto Wrapper *Truthy*!

## 🎯 Objetivo
Entender a diferença entre o *Auto-Boxing* automático do motor V8 e o perigo de instanciar objetos empacotadores com `new Boolean(false)` ou `new Number(0)`.

## 📖 Conceito (Aprenda antes de codar)
Já parou para pensar: se `"ola"` é um **valor primitivo** (e não um objeto), como `"ola".toUpperCase()` funciona? Por baixo dos panos, o motor V8 realiza um truque invisível chamado **Auto-Boxing**: na fração de nanossegundo em que você usa o ponto `.` em `string`, `number` ou `boolean`, o motor cria um objeto *wrapper* temporário (`String`, `Number` ou `Boolean`), executa o método e **destrói o wrapper imediatamente**, mantendo o seu valor leve e primitivo!

O desastre acontece quando alguém chama `new Boolean(false)`, `new Number(0)` ou `new String("")` explicitamente com a palavra-chave **`new`**! Com `new`, o JavaScript **não** devolve um primitivo: ele aloca um **Objeto Wrapper permanente no *heap*** (`typeof === "object"`).

E qual é a regra absoluta de booleanos para objetos em JavaScript? **Todo objeto na memória é *Truthy* (verdadeiro)** — inclusive `new Boolean(false)`! Ou seja, `if (new Boolean(false))` entra no bloco `if` como se fosse `true`, e `new Number(0) === 0` dá `false` porque compara um `object` com um `number`! Para converter tipos, chame `Boolean(x)`, `Number(x)` e `String(x)` **sem `new`**.

```javascript
// Cenário análogo: flag de alarme criada incorretamente com new
const alarmeObjeto = new Boolean(false);
if (alarmeObjeto) {
  console.log("Sirene disparou por engano! typeof:", typeof alarmeObjeto); // "object"
}

const alarmePrimitivo = Boolean(false); // Sem new -> primitivo false!
console.log("Sirene com primitivo:", alarmePrimitivo); // false
```

## 📝 O que fazer
1. Execute ou analise o código atual de `exercicio14.js`: repare como `new Boolean(false)` bloqueia o sistema por engano e `new Number(0) === 0` falha.
2. Corrija `modoManutencao` e `tentativasLogin` removendo a palavra-chave `new` (usando `Boolean(false)` e `Number(0)` — ou os literais primitivos equivalentes).
3. Confirme que a saída passa a exibir `typeof modoManutencao: boolean`, `Sistema liberado para usuários!` e `Tentativas === 0? true`.

## 💡 Dica
Nunca use `new Boolean()`, `new Number()` ou `new String()` em código JavaScript moderno. Sem `new`, `Boolean()`, `Number()` e `String()` atuam como funções puras de conversão e retornam tipos primitivos rápidos e previsíveis.

## ✅ Resultado esperado
```text
typeof modoManutencao: boolean
Sistema liberado para usuários!
Tentativas === 0? true
```

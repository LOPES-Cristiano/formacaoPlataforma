# Exercício 04 — Números Gigantes com `BigInt` (`9007199254740991n` e `MAX_SAFE_INTEGER`)

## 🎯 Objetivo
Entender o limite de precisão de 53 bits do tipo `number` (`Number.MAX_SAFE_INTEGER`) e utilizar o primitivo `BigInt` (`n`) para cálculos inteiros exatos de qualquer tamanho.

## 📖 Conceito (Aprenda antes de codar)
Como o tipo `number` divide seus 64 bits entre sinal (1 bit), expoente (11 bits) e mantissa/fração (52 bits + 1 implícito = **53 bits**), ele só consegue representar inteiros com precisão absoluta até $2^{53} - 1$, constante conhecida como `Number.MAX_SAFE_INTEGER` (`9007199254740991`). Acima disso, faltam bits para representar números ímpares, causando colisões silenciosas gravíssimas: `9007199254740991 + 1` e `9007199254740991 + 2` resultam ambos em `9007199254740992`!

Imagine receber IDs de 64 bits do Twitter/Snowflake, chaves primárias `BIGINT` do PostgreSQL ou contadores criptográficos e ver dois pedidos diferentes virarem o mesmo ID! Para resolver isso, o ES2020 introduziu o primitivo **`BigInt`**, criado adicionando o sufixo `n` ao final de um inteiro literal (ex.: `9007199254740991n`) ou chamando `BigInt("...")`.

No motor V8, um `BigInt` não usa ponto flutuante fixo: ele aloca blocos dinâmicos na memória (*heap*) que crescem conforme necessário. Por segurança, o JS **proíbe misturar `BigInt` e `number` na mesma conta** (`10n + 2` lança `TypeError`), exigindo que ambos sejam `BigInt` (`10n + 2n`).

```javascript
// Cenário análogo: IDs Snowflake de mensagens em larga escala
const maxNumber = Number.MAX_SAFE_INTEGER;
console.log(maxNumber + 1 === maxNumber + 2); // true (perda de precisão!)

const idMensagem = 9007199254740991n;
const proximaMensagem = idMensagem + 2n;
console.log("Próximo ID:", proximaMensagem.toString()); // 9007199254740993
```

## 📝 O que fazer
1. Guarde `Number.MAX_SAFE_INTEGER` na constante `limiteSeguro` e guarde o resultado da comparação `(limiteSeguro + 1) === (limiteSeguro + 2)` na constante `colisaoNumber`.
2. Declare `const idTransacaoBase = 9007199254740991n;` e calcule `const idTransacaoSeguinte = idTransacaoBase + 2n;`.
3. Exiba o limite seguro, o booleano de colisão do `Number` e o `idTransacaoSeguinte` convertido em texto (sem o `n` final, usando concatenação ou `.toString()`).

## 💡 Dica
Se você passar um `BigInt` isolado direto para `console.log(10n)`, o Node.js exibe `10n` para sinalizar o tipo no terminal. Porém, ao concatenar com string (`"ID: " + idTransacaoSeguinte`) ou chamar `.toString()`, o sufixo `n` não aparece. E lembre-se: `BigInt` suporta apenas números inteiros (`1.5n` é erro de sintaxe!).

## ✅ Resultado esperado
```text
Limite seguro Number: 9007199254740991
Colisão no Number (+1 === +2): true
ID preciso com BigInt: 9007199254740993
```

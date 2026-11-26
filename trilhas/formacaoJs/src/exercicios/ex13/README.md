# Exercício 13 — Inspecionando com `typeof` e a Pegadinha Histórica `typeof null === "object"`

## 🎯 Objetivo
Inspecionar tipos em tempo de execução com o operador `typeof` e implementar a verificação segura que diferencia objetos reais do primitivo `null`.

## 📖 Conceito (Aprenda antes de codar)
O operador unário `typeof` devolve uma `string` indicando o tipo do operando em tempo de execução (`"string"`, `"number"`, `"bigint"`, `"boolean"`, `"undefined"`, `"symbol"`, `"object"` ou `"function"`). Ele é indispensável para validar entradas dinâmicas antes de acessar propriedades.

Porém, o JavaScript carrega desde 1995 uma das pegadinhas históricas mais famosas da computação: **`typeof null` retorna `"object"`** — embora `null` seja, pela especificação oficial ECMAScript, um **tipo primitivo**!

**Por que isso acontece por baixo dos panos?** Na primeira versão do motor JS criada por Brendan Eich em 10 dias para o Netscape Navigator, cada valor ocupava 32 bits e os primeiros 3 bits funcionavam como uma *etiqueta de tipo* (*type tag*): a etiqueta `000` significava "referência de objeto". Como `null` foi representado pelo ponteiro nulo da linguagem C (`0x00000000`, todos os bits zero), seus bits iniciais também eram `000`, fazendo o `typeof` lê-lo como `"object"`! Anos depois, o comitê TC39 tentou corrigir para `"null"`, mas isso quebrou milhões de sites existentes na Web e a correção foi cancelada para sempre.

```javascript
// Cenário análogo: protegendo leitura de resposta JSON que pode vir null
const respostaApi = null;

// ERRADO: typeof respostaApi === "object" passa mesmo sendo null!
const ehObjetoSeguro = typeof respostaApi === "object" && respostaApi !== null;
console.log("É objeto seguro?", ehObjetoSeguro); // false
```

## 📝 O que fazer
1. Mantenha as constantes de amostra fornecidas (`amostraTexto`, `amostraBig`, `amostraIndefinida`, `amostraNula` e `amostraObjeto`).
2. Imprima o resultado de `typeof` para as quatro primeiras amostras conforme o resultado esperado.
3. Crie duas constantes booleanas (`nuloEhObjetoReal` e `configEhObjetoReal`) aplicando a expressão segura `typeof valor === "object" && valor !== null` para `amostraNula` e `amostraObjeto`, e imprima ambas.

## 💡 Dica
Gravação mental para entrevistas e código de produção: sempre que escrever `typeof x === "object"` antes de ler `x.algumaCoisa`, adicione imediatamente `&& x !== null` (e, se quiser excluir arrays também, `&& !Array.isArray(x)`).

## ✅ Resultado esperado
```text
typeof "JS": string
typeof 10n: bigint
typeof undefined: undefined
typeof null (pegadinha!): object
null é objeto real? false
{ ativo: true } é objeto real? true
```

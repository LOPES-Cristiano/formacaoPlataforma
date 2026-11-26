# Exercício 21 — Escopo de Bloco e *Temporal Dead Zone* (Hoisting de `var` vs `let`/`const`)

## 🎯 Objetivo
Compreender o isolamento de escopo de bloco `{ ... }` com `let`/`const` e experimentar na prática como a *Temporal Dead Zone* (TDZ) impede leituras antes da declaração.

## 📖 Conceito (Aprenda antes de codar)
Antes de executar a primeira linha de um escopo, o motor V8 realiza uma **Fase de Criação**: ele mapeia todas as declarações existentes ali (fenômeno conhecido como **Hoisting** ou "içamento"). A diferença brutal está em como cada palavra-chave é tratada nessa fase:

Com o legado **`var`**, o motor ignora completamente blocos `{ ... }` (vazando a variável para a função inteira ou escopo global!) e já a inicializa como `undefined` no topo — permitindo ler uma variável *antes* da linha onde ela foi escrita sem dar erro, gerando bugs silenciosos terríveis.

Com **`let` e `const`**, duas proteções vitais entram em cena:
1. **Escopo de Bloco Estrito**: variáveis declaradas dentro de `{ ... }` nascem e morrem ali dentro, permitindo inclusive criar uma variável interna com o mesmo nome (*shadowing*) sem sujar a externa.
2. **Temporal Dead Zone (TDZ)**: entre o início do bloco `{` e a linha exata da declaração `let`/`const`, o identificador já é conhecido pelo motor, mas permanece **não inicializado na Zona Morta Temporal**. Tentar lê-lo uma linha antes dispara imediatamente um `ReferenceError`!

```javascript
// Cenário análogo: isolamento de bloco e captura de erro da TDZ
const modo = "produção";
{
  const modo = "teste"; // Shadowing seguro: existe só neste bloco!
  console.log("Interno:", modo); // "teste"
}
console.log("Externo:", modo); // "produção"
```

## 📝 O que fazer
1. Declare `const ambiente = "producao";` no escopo externo.
2. Abra um bloco `{ ... }` contendo `const ambiente = "sandbox";` e `const chaveBloco = "TMP-900";`, imprimindo lá dentro `Dentro do bloco: sandbox (TMP-900)`.
3. Fora do bloco, imprima `Fora do bloco: producao | typeof chaveBloco: undefined` (mostrando que `chaveBloco` não vazou) e use um bloco `try { console.log(taxaTdz); let taxaTdz = 15; } catch (erro) { ... }` para imprimir `Acesso na TDZ bloqueado com: ReferenceError` usando `erro.name`.

## 💡 Dica
Curiosidade de bastidor: `typeof variavelNuncaDeclarada` é o único caso que retorna `"undefined"` sem lançar erro (útil para checar `chaveBloco` fora do bloco!). Porém, se você fizer `typeof taxaTdz` *dentro* do bloco antes de `let taxaTdz`, a TDZ age e lança `ReferenceError`!

## ✅ Resultado esperado
```text
Dentro do bloco: sandbox (TMP-900)
Fora do bloco: producao | typeof chaveBloco: undefined
Acesso na TDZ bloqueado com: ReferenceError
```

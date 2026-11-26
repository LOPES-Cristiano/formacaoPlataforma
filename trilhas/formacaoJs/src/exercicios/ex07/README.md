# Exercício 07 — `undefined` vs `null` — Ausência Não Inicializada vs Vazio Intencional

## 🎯 Objetivo
Diferenciar conceitualmente e no código os dois primitivos de ausência do JavaScript: `undefined` (padrão automático do motor) e `null` (ausência intencional definida pelo programador).

## 📖 Conceito (Aprenda antes de codar)
A maioria das linguagens possui apenas um valor nulo (`null`, `nil` ou `None`), mas o JavaScript possui **dois primitivos distintos** para representar ausência de valor: `undefined` e `null`. Entender a semântica de cada um separa código amador de modelagem profissional.

**`undefined`** é a resposta automática do motor V8 quando algo **ainda não foi preenchido ou sequer existe**: uma variável declarada com `let x;` sem valor inicial, uma propriedade inexistente em um objeto (`usuario.apelido`) ou uma função sem `return` explícito. Na prática, `undefined` significa *"o motor reservou ou buscou o espaço, mas ninguém colocou nada lá"*.

**`null`**, por outro lado, é um carimbo **intencional** colocado por você, pessoa desenvolvedora, para dizer: *"este campo existe no domínio do sistema e, neste momento, está deliberadamente vazio"* (por exemplo, `cupomAplicado = null` ou `dataCancelamento = null`). Essa distinção brilha ao gerar JSON para APIs: `JSON.stringify({ a: undefined, b: null })` omite `a` completamente e envia apenas `{"b":null}`!

```javascript
// Cenário análogo: triagem médica de pronto-socorro
let medicoResponsavel; // Ainda não atribuído pelo sistema -> undefined
let alergiaConhecida = null; // Triagem concluída: paciente confirmou não ter alergias -> null

console.log("Médico:", medicoResponsavel); // undefined
console.log("Alergia:", alergiaConhecida); // null
console.log(medicoResponsavel === alergiaConhecida); // false
```

## 📝 O que fazer
1. Declare `let telefoneSecundario;` sem atribuir nenhum valor inicial (deixando o motor inicializá-la com `undefined`).
2. Declare `let cupomDesconto = null;` para indicar explicitamente que o cliente optou por finalizar sem cupom.
3. Exiba os dois valores e, na terceira linha, mostre o resultado da igualdade estrita `telefoneSecundario === cupomDesconto`.

## 💡 Dica
Evite escrever `let x = undefined;` manualmente no dia a dia: quando quiser limpar uma variável ou indicar ausência intencional de valor, atribua `null`. E atenção: com igualdade solta `undefined == null` dá `true`, mas com igualdade estrita `undefined === null` dá `false` porque são tipos primitivos diferentes!

## ✅ Resultado esperado
```text
Telefone secundário: undefined
Cupom de desconto: null
São estritamente iguais? false
```

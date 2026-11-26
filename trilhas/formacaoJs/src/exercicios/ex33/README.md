# Exercício 33 — Funções Declarativas, Parâmetros Padrão e `return` (`undefined` Implícito)

## 🎯 Objetivo
Declarar funções reutilizáveis com parâmetros padrão (`= valor`) e distinguir com clareza o envio de dados via `return` da exibição visual com `console.log`.

## 📖 Conceito (Aprenda antes de codar)
Funções são os blocos fundamentais de modularização em JavaScript. Toda vez que você invoca `minhaFuncao(arg)`, o motor V8 empilha um novo **Contexto de Execução (*Stack Frame*)** na **Call Stack**, aloca os parâmetros locais e executa o corpo da função.

A confusão número 1 de quem está começando é misturar `console.log` com `return`:
- **`console.log`** apenas escreve caracteres na tela do terminal — ele **não entrega valor nenhum** para o restante do programa!
- **`return expressao;`** encerra imediatamente a função, desempilha o *frame* da Call Stack e **devolve o valor calculado** para quem chamou (`const resultado = minhaFuncao()`). Se uma função chega ao `}` final sem executar um `return`, o motor V8 devolve automaticamente **`undefined`**!

Desde o ES6, podemos definir **parâmetros padrão** diretamente na assinatura (`function calcular(valor, taxa = 10)`). O padrão entra em ação exclusivamente quando o argumento não é passado ou vale `undefined`.

```javascript
// Cenário análogo: função pura com return vs função de log sem return
function converterMinutosEmSegundos(minutos = 1) {
  return minutos * 60;
}
function avisarTerminal(texto) {
  console.log("[AVISO]", texto);
  // Sem return -> devolve undefined implicitamente!
}

const segs = converterMinutosEmSegundos(5); // 300
const retornoVazio = avisarTerminal("Pronto"); // imprime [AVISO] Pronto, e retornoVazio === undefined
```

## 📝 O que fazer
1. Declare `function calcularPrecoComImposto(valorBase, aliquotaPercentual = 10)` retornando (`return`) `valorBase + (valorBase * aliquotaPercentual) / 100`.
2. Declare `function emitirLogAuditoria(mensagem)` que apenas executa `console.log(`[AUDITORIA] ${mensagem}`)` **sem** usar `return`.
3. Imprima o retorno de `calcularPrecoComImposto(200)` (usando o padrão `10`), depois `calcularPrecoComImposto(200, 25)`, chame `const retornoAuditoria = emitirLogAuditoria("Cálculos finalizados");` e imprima `Retorno implícito sem return: undefined`.

## 💡 Dica
Detalhe fino para entrevistas: se você chamar `calcularPrecoComImposto(200, undefined)`, o parâmetro padrão `10` **é ativado**; porém, se chamar `calcularPrecoComImposto(200, null)`, `null` não dispara o padrão e é coagido a `0` na multiplicação!

## ✅ Resultado esperado
```text
Preço com alíquota padrão (10%): R$ 220.00
Preço com alíquota customizada (25%): R$ 250.00
[AUDITORIA] Cálculos finalizados
Retorno implícito sem return: undefined
```

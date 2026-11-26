# Exercício 22 — Desafio Caça-Bugs — Auditando um Checkout Cheio de Coerções Silenciosas

## 🎯 Objetivo
Encontrar e eliminar quatro bugs reais de coerção, wrapper *truthy*, `NaN` e array vazio em um motor de fechamento de pedido de e-commerce.

## 📖 Conceito (Aprenda antes de codar)
Em sistemas reais de produção, as pegadinhas dos Módulos 1 e 2 raramente aparecem isoladas com um aviso luminoso: elas se combinam em fluxos críticos como **fechamento de pedido (*checkout*)**, gerando prejuízos financeiros silenciosos sem lançar uma única exceção no servidor!

Vamos revisar nosso arsenal de auditoria antes de mergulhar no código defeituoso:
1. **Strings numéricas + operador `+`**: entradas como `"49.90"` e `"15.00"` devem ser convertidas explicitamente com `Number()` e operadas em **centavos inteiros** (`Math.round(valor * 100)`) para evitar concatenação e imprecisão binária.
2. **Wrapper `new Boolean(false)`**: qualquer `new Boolean(...)` é um objeto *Truthy*! Use `Boolean(false)` ou `false` primitivo.
3. **Teste de `NaN`**: `desconto === NaN` é sempre `false`, deixando um `NaN` contaminar toda a soma final. Use `Number.isNaN(desconto)` para fazer *fallback* para `0`.
4. **Array vazio `[]` em `if`**: `if (brindesExtras)` é `true` mesmo para `[]`! Cheque `brindesExtras.length > 0`.

```javascript
// Cenário análogo: higienizando um valor de desconto opcional
const descontoBruto = Number("SEM_CUPOM"); // NaN
const descontoSeguroReais = Number.isNaN(descontoBruto) ? 0 : descontoBruto;
const descontoCentavos = Math.round(descontoSeguroReais * 100);
console.log("Desconto validado (centavos):", descontoCentavos); // 0
```

## 📝 O que fazer
1. Audite o arquivo `exercicio22.js` e corrija os **4 bugs** marcados: (1) remova `new` de `freteGratis` para usar um booleano primitivo `false`; (2) corrija o teste de cupom inválido usando `Number.isNaN(descontoConvertido)` para zerar o desconto quando for `NaN`.
2. Corrija (3) a checagem de `itensEmbalagemPresente` usando `itensEmbalagemPresente.length > 0` (para não cobrar R$ 5,00 de uma lista vazia `[]`).
3. Corrija (4) o cálculo final convertendo `precoUnitarioInput`, `quantidadeInput` e `fretePadraoInput` com `Number()` e somando tudo em **centavos inteiros** (`subtotalCentavos + freteCentavos + taxaPresenteCentavos - descontoCentavos`), exibindo as 4 linhas do relatório.

## 💡 Dica
Teste rodar `node exercicio22.js` **antes** de editar para ver o tamanho do estrago original (frete zerado indevidamente, embalagem cobrada à toa e total final virando `NaN`!). Depois de corrigir os 4 pontos, `2 * 49.90 + 15.00 = R$ 114.80` cravados.

## ✅ Resultado esperado
```text
Subtotal itens: R$ 99.80
Frete cobrado: R$ 15.00
Taxa presente: R$ 0.00
Total auditado: R$ 114.80
```

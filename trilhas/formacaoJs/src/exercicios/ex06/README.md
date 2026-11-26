# Exercício 06 — Tipo `boolean` e Lógica Verdadeiro/Falso

## 🎯 Objetivo
Trabalhar com o tipo primitivo `boolean` (`true` e `false`) tanto por atribuição direta quanto como resultado de expressões relacionais e lógicas.

## 📖 Conceito (Aprenda antes de codar)
Batizado em homenagem ao matemático George Boole, o tipo primitivo `boolean` admite apenas dois valores literais em todo o universo do JavaScript: `true` (verdadeiro) e `false` (falso), escritos em letras minúsculas e **sem aspas**.

No motor JS, valores booleanos nascem de duas fontes principais: **flags de estado** (ex.: `const emailConfirmado = true`) ou **expressões de comparação** avaliadas em tempo de execução (ex.: `saldo >= valorCompra`). Sempre que o operador `>=`, `<` ou `===` compara dois operandos, a expressão inteira colapsa em um `true` ou `false` puro.

Combinando booleanos com operadores lógicos como `!` (*NÃO*, que inverte `false` para `true`) e `&&` (*E*, que exige que todas as condições sejam verdadeiras), construímos regras de negócio expressivas e autoexplicativas antes mesmo de escrever qualquer bloco `if`.

```javascript
// Cenário análogo: liberação de embarque em catraca eletrônica
const bilheteValido = true;
const catracaEmManutencao = false;
const creditosCartao = 12.0;
const tarifa = 5.5;

const possuiSaldo = creditosCartao >= tarifa;
const liberarCatraca = bilheteValido && !catracaEmManutencao && possuiSaldo;
console.log("Catraca liberada?", liberarCatraca); // true
```

## 📝 O que fazer
1. Declare `const emailVerificado = true;` e `const contaBloqueada = false;`.
2. Declare `const saldoAtual = 250;` e `const valorCompra = 180;`, e calcule `const saldoSuficiente = saldoAtual >= valorCompra;`.
3. Calcule `const compraAprovada = emailVerificado && !contaBloqueada && saldoSuficiente;` e exiba os quatro indicadores conforme o resultado esperado.

## 💡 Dica
Jamais confunda o booleano `false` com a string `"false"`! Como veremos no Módulo 2, qualquer string não vazia (inclusive `"false"`) é tratada como *verdadeira* em testes condicionais, gerando bugs graves quando variáveis de ambiente vêm como texto.

## ✅ Resultado esperado
```text
E-mail verificado: true
Conta bloqueada: false
Saldo suficiente: true
Compra aprovada: true
```

# Exercício 38 — Pegadinha #6 (Caça-Bug) — O Contexto `this` em Objetos (Método Tradicional vs Arrow Function)

## 🎯 Objetivo
Diagnosticar e corrigir o bug clássico de escrever métodos de objeto com *Arrow Functions*, compreendendo a diferença entre `this` dinâmico e `this` léxico.

## 📖 Conceito (Aprenda antes de codar)
Depois de se apaixonar pela sintaxe curta das *Arrow Functions*, quase todo iniciante tenta escrever métodos de um objeto usando `=>`... e vê `this.nome` virar `undefined` e `this.saldo` virar `NaN`!

**Por que isso acontece no motor V8?**
- **Métodos tradicionais (`depositar(v) { ... }`)** possuem **`this` dinâmico**: o valor de `this` é decidido **na hora da chamada**, apontando para o objeto à esquerda do ponto (`carteira.depositar(50)` faz `this` ser `carteira`!).
- **Arrow Functions (`() => { ... }`) NÃO possuem `this` próprio!** Elas ignoram quem está à esquerda do ponto e herdam o `this` do escopo léxico ao redor de onde o objeto foi escrito. Atenção ao detalhe crucial: **as chaves `{ ... }` de um objeto literal NÃO criam um escopo de `this`**! Assim, a *Arrow Function* vaza lá para o topo do arquivo Node.js, onde `this.titular` é `undefined`!

Quando *Arrow Functions* brilham com `this`? **Dentro** de um método tradicional (por exemplo, num callback de `.map()` ou `setTimeout`), justamente porque ali ela herda o `this` correto do método pai!

```javascript
// Cenário análogo: comparando método com => vs método conciso tradicional
const cronometro = {
  segundos: 10,
  errado: () => this.segundos, // undefined!
  certo() {
    return this.segundos; // 10!
  }
};
console.log(cronometro.errado(), cronometro.certo());
```

## 📝 O que fazer
1. Analise `exercicio38.js`: os métodos `adicionarSaldo` e `gerarExtrato` foram declarados como *Arrow Functions* (`=>`), quebrando `this.saldo` e `this.titular`!
2. Refatore ambos os métodos para a sintaxe de **método conciso tradicional** (`adicionarSaldo(valorCentavos) { ... }` e `gerarExtrato() { ... }`).
3. Confirme que após somar `5000` centavos (R$ 50,00) aos `15000` iniciais, o extrato imprime `Titular: Helena | Saldo: R$ 200.00`.

## 💡 Dica
Regra prática infalível: para **métodos de primeiro nível** de um objeto literal (ou protótipo), **sempre use método tradicional `metodo() {}`**; para **callbacks internos** dentro desse método, **use Arrow Function `() => {}`**!

## ✅ Resultado esperado
```text
Titular: Helena | Saldo: R$ 200.00
```

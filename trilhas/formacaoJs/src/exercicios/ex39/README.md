# Exercício 39 — Criando Sua Primeira `class` Moderna e `constructor` (`Produto`)

## 🎯 Objetivo
Definir um molde estruturado com `class` e `constructor`, instanciando múltiplos objetos independentes com `new` e compartilhando métodos via protótipo.

## 📖 Conceito (Aprenda antes de codar)
Criar um único objeto literal é ótimo, mas imagine cadastrar 500 produtos repetindo manualmente os mesmos métodos em todos eles: além de duplicar código, você gastaria memória alocando 500 cópias das mesmas funções! É para isso que existe a palavra-chave **`class`**.

**O que acontece por baixo dos panos quando você chama `new Produto("Teclado", 35000, 4)`?** O motor V8 executa quatro passos automáticos:
1. Aloca um novo objeto vazio na memória (*Heap*);
2. Conecta o elo oculto `[[Prototype]]` desse objeto ao objeto compartilhado `Produto.prototype` (onde os métodos moram **uma única vez** para todas as instâncias!);
3. Executa o método especial **`constructor`** apontando `this` para esse novo objeto, gravando seus dados individuais (`this.nome`, `this.precoCentavos`, `this.estoque`);
4. Devolve automaticamente a instância pronta!

Além disso, todo código dentro de uma `class` roda automaticamente em *Strict Mode* (`"use strict"`) e impede chamar a classe sem `new` (`TypeError`).

```javascript
// Cenário análogo: molde de Curso com instâncias independentes
class Curso {
  constructor(titulo, horas) {
    this.titulo = titulo;
    this.horas = horas;
  }
  descrever() {
    return `${this.titulo} (${this.horas}h)`;
  }
}
const c1 = new Curso("Node.js", 40);
console.log(c1.descrever(), c1 instanceof Curso); // "Node.js (40h)" true
```

## 📝 O que fazer
1. Declare `class Produto` com `constructor(nome, precoCentavos, estoque)` inicializando `this.nome`, `this.precoCentavos` e `this.estoque`.
2. Adicione na classe os métodos `calcularValorEstoqueCentavos()` (retornando `this.precoCentavos * this.estoque`) e `formatarEtiqueta()` (retornando `` `${this.nome} | R$ ${(this.precoCentavos / 100).toFixed(2)} | Estoque: ${this.estoque}` ``).
3. Instancie `teclado = new Produto("Teclado Mecânico", 35000, 4)` e `mouse = new Produto("Mouse Óptico", 12000, 10)`, imprimindo as duas etiquetas, o valor em estoque do teclado formatado e `teclado instanceof Produto`.

## 💡 Dica
Dentro do corpo de uma `class`, **não use vírgulas** separando um método do outro (diferente de objetos literais `{ a() {}, b() {} }`) e não escreva a palavra `function` antes do nome do método!

## ✅ Resultado esperado
```text
Teclado Mecânico | R$ 350.00 | Estoque: 4
Mouse Óptico | R$ 120.00 | Estoque: 10
Valor total em estoque (Teclado): R$ 1400.00
É instância de Produto? true
```

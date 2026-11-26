# Exercício 34 — Expressões de Função vs *Arrow Functions* (`=>`) e Retorno Conciso

## 🎯 Objetivo
Comparar expressões de função e *Arrow Functions* (`=>`), dominando o retorno implícito de expressões e o retorno literal de objetos com `({ ... })`.

## 📖 Conceito (Aprenda antes de codar)
Além das declarações `function nome() {}` (que sofrem *hoisting* completo e podem ser chamadas antes da linha em que aparecem), em JavaScript funções são **valores de primeira classe**: podemos guardá-las dentro de uma constante `const calcular = function(x) { return x * 2; }` (*Function Expression*) ou usar a sintaxe enxuta do ES6: ***Arrow Functions* (`=>`)**.

Como ambas moram em uma `const`, elas respeitam a *Temporal Dead Zone* (só podem ser chamadas após a linha de criação). A grande elegância da *Arrow Function* aparece em transformações curtas: quando omitimos as chaves `{ ... }` após a seta `=>`, ocorre o **retorno conciso (implícito)** — o resultado da expressão é devolvido automaticamente sem escrever `return`!

**Cuidado com a pegadinha sintática ao retornar objetos literais!** Se você escrever `(id) => { id: id }`, o *parser* do V8 pensa que `{` abriu um bloco de função comum (e retorna `undefined`)! Para devolver um objeto literal no formato conciso, envolva-o entre parênteses: **`(id) => ({ id })`**.

```javascript
// Cenário análogo: conversão concisa e retorno de objeto entre parênteses
const dobrar = (n) => n * 2;
const empacotarMetrica = (sensor, valor) => ({ sensor, dobro: dobrar(valor) });

console.log(empacotarMetrica("CPU", 40)); // { sensor: 'CPU', dobro: 80 }
```

## 📝 O que fazer
1. Crie uma expressão de função tradicional `const calcularAreaRetangulo = function (largura, altura) { return largura * altura; };`.
2. Crie uma *Arrow Function* de retorno conciso (sem `{}` e sem `return`) `const celsiusParaFahrenheit = (celsius) => celsius * 1.8 + 32;`.
3. Crie uma *Arrow Function* de retorno conciso devolvendo um objeto literal entre parênteses `const criarLeituraSensor = (id, celsius) => ({ id, celsius, fahrenheit: celsiusParaFahrenheit(celsius) });` e imprima os três resultados formatados.

## 💡 Dica
Além da sintaxe curta, *Arrow Functions* têm uma diferença estrutural profunda no motor V8: elas **não possuem `this` próprio** nem objeto `arguments` (como veremos na Pegadinha #6 do `ex38`!).

## ✅ Resultado esperado
```text
Área do retângulo (8x5): 40
25°C em Fahrenheit: 77°F
Leitura estruturada: Sensor TERM-01 -> 25°C / 77°F
```

# Exercício 02 — `const` vs `let` — Reatribuição Segura (e Por Que Aposentar o `var`)

## 🎯 Objetivo
Declarar vínculos imutáveis com `const` e variáveis reatribuíveis com `let`, compreendendo na prática por que o antigo `var` foi aposentado no JavaScript moderno.

## 📖 Conceito (Aprenda antes de codar)
Uma variável não é exatamente uma "caixinha", mas um **rótulo (identificador)** registrado na tabela de símbolos da memória (*Lexical Environment*) apontando para um valor. A partir do ES6 (ECMAScript 2015), o JavaScript introduziu `const` e `let` para substituir o problemático `var` dos anos 1990.

Quando declaramos um identificador com `const`, o motor V8 trava esse vínculo: tentar fazer `taxa = 10` novamente dispara imediatamente um `TypeError: Assignment to constant variable`. Já o `let` sinaliza claramente para quem lê o código: *"este identificador mudará de valor ao longo do tempo"* (como um contador de progresso ou saldo acumulado).

Por que aposentar o `var`? Porque o `var` ignora blocos `{ ... }` de `if` e `for`, permite redeclarar a mesma variável duas vezes no mesmo escopo sem avisar (sobrescrevendo dados silenciosamente) e sofre *hoisting* inicializado como `undefined`. A regra de ouro da indústria hoje é simples: **use `const` por padrão; mude para `let` apenas quando precisar reatribuir; nunca use `var`.**

```javascript
// Cenário análogo: rastreamento de leitura de um livro
const tituloLivro = "Arquitetura Limpa";
const totalCapitulos = 34;
let capitulosLidos = 0;

capitulosLidos = 5; // Permitido porque usamos let!
console.log("Livro:", tituloLivro);
console.log("Progresso:", capitulosLidos, "de", totalCapitulos);
```

## 📝 O que fazer
1. Declare uma constante `nomeTrilha` com o texto `"Formação JavaScript"` e uma constante `cargaHoraria` com o número `120`.
2. Declare uma variável reatribuível `let modulosConcluidos = 0;` e, logo abaixo, reatribua `modulosConcluidos = 1;` (sem repetir a palavra `let`!).
3. Imprima três linhas no console usando concatenação ou template string: `Trilha: Formação JavaScript`, `Carga horária: 120h` e `Módulos concluídos: 1`.

## 💡 Dica
Para atualizar uma variável criada com `let`, escreva apenas `modulosConcluidos = 1;`. Se você escrever `let modulosConcluidos = 1;` novamente no mesmo escopo, o motor lançará `SyntaxError: Identifier 'modulosConcluidos' has already been declared`.

## ✅ Resultado esperado
```text
Trilha: Formação JavaScript
Carga horária: 120h
Módulos concluídos: 1
```

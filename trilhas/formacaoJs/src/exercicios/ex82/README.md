# Exercício 82 — Composição e Pipeline Funcional (`pipe` e *Currying*)

## 🎯 Objetivo
Construir pipelines funcionais reutilizáveis implementando `pipe(...fns)` com `.reduce()` e funções configuráveis via *currying*.

## 📖 Conceito (Aprenda antes de codar)
Na programação funcional, em vez de aninhar chamadas difíceis de ler de dentro para fora como `prefixar(substituir(limpar(texto)))`, criamos uma função **`pipe(f1, f2, f3)`** que encadeia funções unárias da **esquerda para a direita**: o valor inicial entra em `f1`, seu retorno alimenta `f2`, e assim por diante! Internamente, `pipe` cabe em uma única linha elegante usando `.reduce()`.

Mas como colocar funções que precisam de configuração (como um multiplicador de desconto ou um prefixo de URL) dentro de um `pipe` que espera funções de 1 argumento? A resposta é **Currying**: uma função que recebe a configuração primeiro e retorna outra função pronta esperando apenas o dado (`const somar = (taxa) => (valor) => valor + taxa`).

```js
const pipe = (...fns) => (inicial) => fns.reduce((val, fn) => fn(val), inicial);
const multiplicar = (fator) => (n) => n * fator;
const dobrarMaisDez = pipe(multiplicar(2), (n) => n + 10);
console.log(dobrarMaisDez(5)); // 20
```

## 📝 O que fazer
1. Implemente `const pipe = (...fns) => (valorInicial) => fns.reduce((acc, fn) => fn(acc), valorInicial);`.
2. Crie as funções utilitárias com *currying* para texto: `normalizarEspacos` (`s => s.trim().replace(/\s+/g, " ")`), `paraMinusculas` (`s => s.toLowerCase()`), `trocarEspacosPor = (sep) => (s) => s.split(" ").join(sep)` e `adicionarPrefixo = (pref) => (s) => pref + s`.
3. Monte `gerarRotaCurso = pipe(normalizarEspacos, paraMinusculas, trocarEspacosPor("-"), adicionarPrefixo("/trilhas/"))` e aplique sobre `"  Arquitetura   Node   Avancada  "`.
4. Crie as funções numéricas curried `multiplicarPor = (fator) => (v) => v * fator` e `somarFixo = (taxa) => (v) => v + taxa`, monte `precificarPlano = pipe(multiplicarPor(0.9), multiplicarPor(1.05), somarFixo(15))` e aplique sobre `200` imprimindo o resultado com `.toFixed(2)`.

## 💡 Dica
Diferença clássica de nomenclatura: **`pipe`** executa as funções da **esquerda para a direita** (`reduce`), na ordem natural de leitura; já **`compose`** executa da **direita para a esquerda** (`reduceRight`), imitando a notação matemática $f(g(x))$. Em JavaScript, `pipe` costuma ser muito mais intuitivo!

## ✅ Resultado esperado
```text
Rota gerada: /trilhas/arquitetura-node-avancada
Preco final calculado: R$ 204.00
```

# Exercício 10 — Atribuição Composta, Incremento e `Math` (`trunc`, `round`, `floor`, `ceil`)

## 🎯 Objetivo
Atualizar variáveis com operadores compostos (`+=`, `-=`, `++`) e escolher o método exato do objeto `Math` para arredondar números positivos e negativos.

## 📖 Conceito (Aprenda antes de codar)
Atualizar acumuladores com `pontos = pontos + 50` é tão frequente que o JS oferece operadores de **atribuição composta** (`+=`, `-=`, `*=`, `/=`) e **incremento/decremento** (`++`, `--`), que somam ou subtraem `1` de uma variável declarada com `let`.

Já para transformar números decimais em inteiros, o objeto nativo `Math` oferece quatro ferramentas com comportamentos cirurgicamente diferentes — especialmente em números negativos:
- `Math.trunc(x)`: **trunca** (corta fora) a parte decimal em direção ao zero (`Math.trunc(-3.7)` vira `-3`).
- `Math.floor(x)`: arredonda sempre para o **piso** (menor inteiro $\le x$, logo `Math.floor(-3.7)` desce para `-4`!).
- `Math.ceil(x)`: arredonda sempre para o **teto** (maior inteiro $\ge x$, ex.: `Math.ceil(2.3)` sobe para `3` — essencial para calcular páginas de listagem ou caixas de transporte!).
- `Math.round(x)`: arredonda para o inteiro mais próximo (`4.4` vira `4`, `4.6` vira `5`).

```javascript
// Cenário análogo: paginação de resultados de busca
let visitas = 10;
visitas += 5;
visitas++; // 16

const totalProdutos = 41;
const porPagina = 20;
const totalPaginas = Math.ceil(totalProdutos / porPagina); // Math.ceil(2.05) -> 3 páginas!
console.log({ visitas, totalPaginas });
```

## 📝 O que fazer
1. Declare `let pontos = 100;`, some `50` com `+=`, subtraia `20` com `-=` e aplique um incremento `pontos++;`.
2. Dados `const totalItens = 23;` e `const itensPorCaixa = 10;`, calcule `const caixasNecessarias = Math.ceil(totalItens / itensPorCaixa);`.
3. Exiba a pontuação final, o total de caixas necessárias e uma linha comparando `Math.trunc(-3.7)`, `Math.floor(-3.7)` e `Math.round(4.6)` exatamente no formato esperado.

## 💡 Dica
Cuidado com a diferença entre pós-incremento (`x++`) e pré-incremento (`++x`) quando usados *dentro* de outra expressão: `console.log(pontos++)` imprime o valor **antigo** antes de somar 1! Prefira deixar `pontos++;` em sua própria linha isolada para manter o código cristalino.

## ✅ Resultado esperado
```text
Pontuação final: 131
Caixas necessárias: 3
trunc(-3.7): -3 | floor(-3.7): -4 | round(4.6): 5
```

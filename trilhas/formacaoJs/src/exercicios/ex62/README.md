# Exercício 62 — Transformando e Filtrando com `.map()` e `.filter()`

## 🎯 Objetivo
Selecionar subconjuntos de dados com `.filter()` e projetar novos formatos ou valores calculados com `.map()` sem mutar a coleção de origem.

## 📖 Conceito (Aprenda antes de codar)
`.filter()` e `.map()` são os dois pilares da programação declarativa com arrays em JavaScript. Ambos recebem uma função *callback* e devolvem um **novo array**, preservando o array original intacto.

- `array.filter(predicado)`: avalia cada item com uma condição booleana; apenas os itens cujo retorno seja *truthy* entram no novo array (que terá entre `0` e `array.length` elementos).
- `array.map(transformador)`: aplica uma transformação `1 -> 1` sobre cada item, gerando um novo array exatamente com o **mesmo tamanho** do array de entrada, mas com os novos valores retornados.

```js
const precos = [50, 120, 300];
const caros = precos.filter((p) => p >= 100); // [120, 300]
const comTaxa = caros.map((p) => p * 1.1);    // [132, 330]
```

## 📝 O que fazer
1. Use `.filter()` sobre `produtos` para obter apenas os itens com `ativo === true` em `ativos`.
2. Use `.filter()` sobre `ativos` para obter em `destaques` apenas os produtos com `preco >= 500`.
3. Use `.map()` sobre `ativos` aplicando 10% de desconto (`p.preco * 0.9`) para gerar um array de strings `etiquetas` no formato `"- <nome>: R$ <precoComDesconto.toFixed(2)>"`.
4. Imprima a contagem `Ativos: X | Destaques (>= 500): Y`, depois cada linha de `etiquetas`, e por fim `Preco original intacto (Cadeira): R$ 900.00` lendo `produtos[0].preco`.

## 💡 Dica
Nunca use `.map()` apenas para fazer `console.log` sem aproveitar o array retornado (para efeitos colaterais use `for...of`), e nunca altere `p.preco = ...` dentro do callback do `.map()` — retorne sempre um **novo valor** ou **novo objeto**!

## ✅ Resultado esperado
```text
Ativos: 3 | Destaques (>= 500): 2
- Cadeira Ergonomica: R$ 810.00
- Mesa Regulavel: R$ 585.00
- Apoio de Punho: R$ 72.00
Preco original intacto (Cadeira): R$ 900.00
```

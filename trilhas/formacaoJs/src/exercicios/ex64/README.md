# Exercício 64 — Consolidando Dados com `.reduce()` (Somas, Totais e Mapas)

## 🎯 Objetivo
Reduzir uma lista de transações tanto a um único número total quanto a um objeto consolidador de receita por categoria.

## 📖 Conceito (Aprenda antes de codar)
Enquanto `.map()` mantém o mesmo número de itens e `.filter()` seleciona um subconjunto, o `.reduce((acumulador, itemAtual) => novoAcumulador, valorInicial)` consegue transformar um array inteiro em **qualquer estrutura final**: um número, uma string, outro array ou um objeto indexado!

A cada passo, o valor retornado pelo callback passa a ser o `acumulador` da próxima iteração. Fornecer o segundo argumento (`valorInicial`, como `0` ou `{}`) é indispensável quando o array contém objetos, pois define o tipo e o ponto de partida exato do acumulador.

```js
const pedidos = [{ depto: "TI", valor: 200 }, { depto: "TI", valor: 150 }];
const porDepto = pedidos.reduce((acc, p) => {
  acc[p.depto] = (acc[p.depto] ?? 0) + p.valor;
  return acc; // obrigatório retornar o acumulador!
}, {});
```

## 📝 O que fazer
1. Use `.reduce(..., 0)` sobre `itensCarrinho` para calcular `faturamentoTotal`, somando `item.preco * item.qtd` de cada linha.
2. Use um segundo `.reduce(..., {})` para construir o objeto `totaisPorCategoria`, acumulando o subtotal (`item.preco * item.qtd`) sob a chave `item.categoria`.
3. Imprima `Faturamento total: R$ 600.00` e, percorrendo `Object.entries(totaisPorCategoria)`, imprima `- <categoria>: R$ <subtotal.toFixed(2)>`.

## 💡 Dica
Duas armadilhas campeãs no `.reduce()`: 1) esquecer o `valorInicial` (`0` em somas de arrays de objetos, fazendo o primeiro objeto virar o acumulador e gerando `"[object Object]150..."`!); 2) esquecer o `return acc;` no final do callback quando consolidamos em um objeto!

## ✅ Resultado esperado
```text
Faturamento total: R$ 600.00
- Livros: R$ 240.00
- Cursos: R$ 150.00
- Hardware: R$ 210.00
```

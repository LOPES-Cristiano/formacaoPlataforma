# Exercício 44 — Composição de Objetos ("Tem-Um": `Pedido`, `Cliente` e `Item`)

## 🎯 Objetivo
Modelar colaborações entre objetos usando Composição (relação "Tem-Um"), conectando instâncias de `Cliente` e `ItemPedido` dentro de `Pedido`.

## 📖 Conceito (Aprenda antes de codar)
Antes de usar Herança (`extends`), todo bom arquiteto de software aplica um teste simples de língua portuguesa: a relação entre as classes é **"É-Um" (*Is-A*)** ou **"Tem-Um" (*Has-A*)**? Um `Pedido` *não é* um `Cliente` nem *é* um `Item` — um `Pedido` **tem um** `Cliente` e **tem vários** objetos `ItemPedido`! Isso é **Composição de Objetos**.

Na composição, classes pequenas, focadas e independentes colaboram delegando responsabilidades umas às outras:
- `Cliente` cuida dos dados de identificação do comprador;
- `ItemPedido` sabe calcular seu próprio subtotal (`precoUnitarioCentavos * quantidade`);
- `Pedido` mantém uma lista privada `#itens = []`, valida se o que está sendo adicionado é realmente um `ItemPedido` (`instanceof`) e soma os subtotais delegando a conta para cada item!

Esse design é flexível, fácil de testar isoladamente e imune às árvores rígidas de herança mal planejada (*"Prefira composição sobre herança quando a relação for Tem-Um"*).

```javascript
// Cenário análogo: Playlist composta por instâncias de Musica
class Musica {
  constructor(titulo, duracaoSeg) {
    this.titulo = titulo;
    this.duracaoSeg = duracaoSeg;
  }
}
class Playlist {
  #faixas = [];
  adicionar(musica) {
    if (musica instanceof Musica) this.#faixas.push(musica);
  }
}
```

## 📝 O que fazer
1. Crie `class Cliente` com `constructor(nome, email)` e `class ItemPedido` com `constructor(descricao, precoUnitarioCentavos, quantidade)` e método `calcularSubtotalCentavos()`.
2. Crie `class Pedido` com `#itens = []` e `constructor(numero, cliente)`. Implemente `adicionarItem(item)` (que lança `TypeError` se `!(item instanceof ItemPedido)`, ou adiciona com `this.#itens.push(item)`), `calcularTotalCentavos()` (somando `item.calcularSubtotalCentavos()` de cada item) e `gerarResumo()`.
3. Monte o pedido `501` para `new Cliente("Clara", "clara@dev.br")`, adicione `new ItemPedido("Livro Arquitetura JS", 8990, 1)` e `new ItemPedido("Caderno Pontilhado", 2500, 2)`, e imprima as 3 linhas do resumo.

## 💡 Dica
Validar `if (!(item instanceof ItemPedido))` na porta de entrada de `adicionarItem` protege o método `calcularTotalCentavos()` de quebrar mais tarde tentando chamar `.calcularSubtotalCentavos()` em um objeto estranho!

## ✅ Resultado esperado
```text
Pedido #501 | Cliente: Clara (clara@dev.br)
Quantidade de linhas de item: 2
Total do pedido: R$ 139.90
```

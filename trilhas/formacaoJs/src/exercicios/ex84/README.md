# Exercício 84 — Desafio Final Node.js — Mini-Motor de Pedidos, Estoque e Auditoria

## 🎯 Objetivo
Integrar POO com encapsulamento, erros de domínio, `Map`, imutabilidade (`Object.freeze`), processamento assíncrono (`async/await`) e consolidação declarativa em um motor completo de pedidos.

## 📖 Conceito (Aprenda antes de codar)
Chegamos ao projeto integrador da trilha! Em um serviço de backend real em Node.js, todos os conceitos que você dominou nos 8 módulos convergem simultaneamente para garantir consistência transacional e rastreabilidade:

- **Classes + Campos Privados (`#estoque`, `#recibos`, `#auditoria`)**: protegem o inventário contra mutações externas não autorizadas.
- **`Map` + Erros de Domínio (`PedidoError extends Error`)**: consultam SKUs em $O(1)$ e sinalizam falhas claras sem corromper o saldo de produtos.
- **Imutabilidade (`Object.freeze`) + `async / await`**: emitem comprovantes imutáveis e processam lotes assíncronos registrando trilha de auditoria tanto para pedidos aprovados quanto rejeitados.

```js
const recibo = Object.freeze({
  pedidoId,
  cliente,
  total,
});
```

## 📝 O que fazer
1. Crie a classe `PedidoError extends Error` salvando `this.codigo = codigo` (`"QUANTIDADE_INVALIDA"`, `"SKU_INEXISTENTE"` ou `"SEM_ESTOQUE"`).
2. Na classe `MotorPedidos`, inicialize `#estoque = new Map()` no `constructor(catalogoInicial)` copiando cada `{ sku, nome, preco, saldo }` como entrada `sku -> { ...item }`, além dos arrays privados `#recibos = []` e `#auditoria = []`.
3. Implemente `async processarPedido({ id, cliente, sku, qtd })`: aguarde uma micro-simulação assíncrona (`await new Promise(r => setTimeout(r, 5))`), valide `qtd > 0` inteira, existência do `sku` no `#estoque` e `produto.saldo >= qtd` (lançando `PedidoError` se falhar). Quando válido, desconte `produto.saldo -= qtd`, crie um recibo congelado com `Object.freeze({ id, cliente, sku, total: produto.preco * qtd })`, salve em `#recibos` e retorne o recibo.
4. Implemente `async processarLote(pedidos)` percorrendo a fila com `try / catch`: em sucesso, adicione `"[APROVADO] #<id> <cliente> -> R$ <total.toFixed(2)>"` em `#auditoria`; em falha (`PedidoError`), adicione `"[REJEITADO] #<id> (<codigo>) -> <message>"` sem interromper o lote! Ao final, imprima a auditoria, o faturamento aprovado (`.reduce()`) e o estoque residual.

## 💡 Dica
Ao carregar `catalogoInicial` no `#estoque`, clone cada item (`{ ...item }`) antes de salvar no `Map` para não mutar o array de entrada externo durante as baixas de estoque!

## ✅ Resultado esperado
```text
=== Auditoria de Pedidos ===
[APROVADO] #101 Alice -> R$ 4500.00
[REJEITADO] #102 (SEM_ESTOQUE) -> Saldo insuficiente para NB-PRO (1/2)
[APROVADO] #103 Carla -> R$ 1050.00
[REJEITADO] #104 (SKU_INEXISTENTE) -> Produto SKU-999 nao encontrado
[REJEITADO] #105 (QUANTIDADE_INVALIDA) -> Quantidade deve ser inteira positiva
=== Fechamento ===
Aprovados: 2 | Faturamento: R$ 5550.00 | Recibos imutaveis: true
Estoque final -> NB-PRO: 1 un | KB-MEC: 2 un
```

# Exercício 59 — Mini-Sistema de Carrinho de Compras

## 🎯 Objetivo
Integrar `record`, `Map`, `Optional`, exceções e `Stream` em um carrinho de compras funcional.

## 📝 O que fazer
Abra o arquivo `Exercicio59.java` e complete os `// TODO:`:
- Implemente uma classe `Carrinho` com operações `adicionar(Produto, int qtd)`, `remover(String codigo)`, `aplicarCupom(String cupom)` e `calcularTotal()`.
- Suporte os cupons `"DESC10"` (10% de desconto) e `"FRETEGRATIS"` (ou desconto fixo de R$ 20,00 acima de R$ 100,00).
- Imprima o resumo detalhado do carrinho antes e depois de remover um item e aplicar o cupom.

## ✅ Resultado esperado
```text
=== Carrinho ===
1. Teclado Mecânico x1 = R$ 350.00
2. Mouse Gamer x2 = R$ 300.00
Subtotal: R$ 650.00
Cupom DESC10 aplicado (-10%)
Total final: R$ 585.00
```

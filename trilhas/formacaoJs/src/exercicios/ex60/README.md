# Exercício 60 — Desafio Final Avançado: Mini-Motor de Regras

## 🎯 Objetivo
Criar um motor de regras extensível para avaliar descontos e aprovações de pedidos.

## 📝 O que fazer
Abra o arquivo `exercicio60.js` e complete os `// TODO:`:
- Defina regras como objetos `{ nome, condicao: (ctx) => boolean, acao: (ctx) => ctx }` (ex.: cliente VIP ganha 15%, compra > R$ 500 ganha frete grátis, primeira compra ganha R$ 30).
- Implemente `executarRegras(contextoInicial, regras)` que aplique todas as regras válidas de forma imutável registrando o histórico de regras disparadas.
- Teste com 2 pedidos diferentes e imprima o valor final e o log de auditoria das regras aplicadas.

## ✅ Resultado esperado
```text
Pedido #101 -> Original: R$ 600.00 | Final: R$ 510.00 | Frete: R$ 0.00
Regras aplicadas: [ 'Desconto VIP 15%', 'Frete Grátis acima de R$ 500' ]
```

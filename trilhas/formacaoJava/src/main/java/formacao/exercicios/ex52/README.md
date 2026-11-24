# Exercício 52 — Streams (filter, map e reduce)

## 🎯 Objetivo
Processar coleções de forma declarativa usando a Stream API do Java.

## 📝 O que fazer
Abra o arquivo `Exercicio52.java` e complete os `// TODO:`:
- Crie um `record Pedido(String cliente, double valor, boolean pago)`.
- Use `stream()`, `filter()` para selecionar apenas pedidos pagos, `map()` para aplicar 10% de cashback informativo ou extrair o valor, e `reduce()` para somar o faturamento.
- Liste em maiúsculas os nomes dos clientes com pedidos pagos acima de R$ 200,00 ordenados alfabeticamente.

## ✅ Resultado esperado
```text
Clientes VIP (pagos > R$ 200): [ANA, CARLOS]
Total faturado (pedidos pagos): R$ 1150.00
```

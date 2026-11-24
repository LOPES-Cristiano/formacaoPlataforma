# Exercício 56 — Switch Pattern Matching

## 🎯 Objetivo
Usar `sealed interface`, `record` e `switch` moderno com Pattern Matching para despachar comportamentos com segurança de tipos.

## 📝 O que fazer
Abra o arquivo `Exercicio56.java` e complete os `// TODO:`:
- Crie uma `sealed interface Pagamento permits Pix, CartaoCredito, Boleto` com os respectivos `record`s.
- Implemente um método `String processar(Pagamento p)` usando `switch` com pattern matching (incluindo guarda `when` para parcelas > 1 no cartão).
- Teste os três tipos de pagamento no `main` e imprima o resumo de cada transação.

## ✅ Resultado esperado
```text
Pix de R$ 150.00 aprovado instantaneamente (chave: ana@pix.br)
Cartão de R$ 600.00 aprovado em 3x de R$ 200.00
Boleto de R$ 250.00 gerado com vencimento em 3 dias úteis
```

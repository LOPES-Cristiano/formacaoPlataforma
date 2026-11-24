# Exercício 57 — Exceções Personalizadas (Custom Exceptions)

## 🎯 Objetivo
Criar e tratar exceções de domínio para regras de negócio claras e previsíveis.

## 📝 O que fazer
Abra o arquivo `Exercicio57.java` e complete os `// TODO:`:
- Crie uma exceção personalizada `SaldoInsuficienteException extends RuntimeException` que guarde o saldo atual e o valor solicitado.
- Crie uma classe `ContaBancaria` com método `sacar(double valor)` que valide valor positivo e lance `SaldoInsuficienteException` quando não houver saldo.
- No `main`, faça um saque válido e um saque inválido capturando a exceção com `try/catch` e exibindo uma mensagem amigável.

## ✅ Resultado esperado
```text
Saque de R$ 200.00 realizado. Saldo atual: R$ 300.00
Erro ao sacar: Saldo insuficiente (saldo: R$ 300.00, solicitado: R$ 500.00)
```

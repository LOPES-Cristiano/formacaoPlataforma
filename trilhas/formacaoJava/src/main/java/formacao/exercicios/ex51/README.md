# Exercício 51 — Java 25 Records

## 🎯 Objetivo
Modelar dados imutáveis com `record`, construtores compactos de validação e métodos derivados.

## 📝 O que fazer
Abra o arquivo `Exercicio51.java` e complete os `// TODO:`:
- Declare um `record Produto(String nome, double preco, int estoque)` com construtor compacto que valide `preco >= 0` e `estoque >= 0`.
- Adicione um método `double valorTotalEmEstoque()` no `record` que retorne `preco * estoque`.
- No `main`, instancie 3 produtos, imprima cada um usando o `toString()` gerado automaticamente e exiba o valor total somado do estoque.

## ✅ Resultado esperado
```text
Produto[nome=Notebook, preco=3500.0, estoque=4] -> Total: R$ 14000.00
Produto[nome=Mouse, preco=120.0, estoque=15] -> Total: R$ 1800.00
Produto[nome=Teclado, preco=280.0, estoque=8] -> Total: R$ 2240.00
Valor geral em estoque: R$ 18040.00
```

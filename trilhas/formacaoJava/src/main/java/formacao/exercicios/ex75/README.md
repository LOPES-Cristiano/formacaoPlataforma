# Exercício 75 — Tratamento Seguro de Erros com `try / catch / finally`

## 🎯 Objetivo
Interceptar falhas previsíveis de conversão e cálculo aritmético usando blocos `try / catch / finally`, impedindo que entradas inválidas derrubem a aplicação.

## 📖 Conceito (Aprenda antes de codar)
Até aqui, quando algo dava errado (como converter `"zero"` em `Integer.parseInt` ou dividir um inteiro por `0`), a JVM encerrava o programa abruptamente imprimindo uma pilha vermelha (*Stack Trace*). Em sistemas reais, uma entrada mal digitada por um cliente **jamais pode derrubar o servidor inteiro**!

O mecanismo de tratamento de exceções do Java separa o fluxo feliz do fluxo de erro em três blocos:
- **`try { ... }`**: envolve as instruções arriscadas que podem lançar exceções.
- **`catch (TipoDaExcecao e) { ... }`**: captura um erro específico caso ele ocorra dentro do `try`, permitindo registrar uma mensagem amigável e seguir a execução.
- **`finally { ... }`**: bloco opcional que **sempre executa** ao final — quer o `try` tenha terminado com sucesso, quer tenha caído em um `catch`! É ideal para logs de auditoria e liberação de recursos.

```java
try {
    int qtd = Integer.parseInt(texto);
    int cota = 100 / qtd;
    System.out.println("Cota: " + cota);
} catch (NumberFormatException e) {
    System.out.println("Texto inválido!");
} catch (ArithmeticException e) {
    System.out.println("Divisão por zero!");
} finally {
    System.out.println("Fim do processamento.");
}
```

## 📝 O que fazer
1. Implemente o método `static void processarParcelamento(String entradaValor, String entradaParcelas)` usando um bloco `try / catch / finally`.
2. Dentro do `try`, converta as duas Strings com `Integer.parseInt(...)`, calcule `int valorParcela = valor / parcelas` e imprima `"Parcelamento aprovado: " + parcelas + "x de R$ " + valorParcela`.
3. Capture `NumberFormatException` imprimindo `"Erro de formato: entrada nao numerica."` e capture `ArithmeticException` imprimindo `"Erro matematico: quantidade de parcelas nao pode ser zero."`.
4. No bloco `finally`, imprima sempre `"Auditoria: tentativa encerrada."`.
5. No `main`, chame `processarParcelamento` exatamente nesta ordem para os 3 cenários: `("1200", "4")`, `("1200", "zero")` e `("1200", "0")`.

## 💡 Dica
Sempre capture as exceções **específicas** (`NumberFormatException`, `ArithmeticException`) em vez de um `catch (Exception e)` genérico que engole qualquer bug inesperado sem distinção!

## ✅ Resultado esperado
```text
Parcelamento aprovado: 4x de R$ 300
Auditoria: tentativa encerrada.
Erro de formato: entrada nao numerica.
Auditoria: tentativa encerrada.
Erro matematico: quantidade de parcelas nao pode ser zero.
Auditoria: tentativa encerrada.
```

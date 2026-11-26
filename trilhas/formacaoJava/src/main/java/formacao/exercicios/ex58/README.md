# Exercício 58 — Algoritmos Clássicos — Fatorial, Número Primo e Fibonacci

## 🎯 Objetivo
Implementar três algoritmos fundamentais da Ciência da Computação em métodos estáticos eficientes: fatorial usando `long`, verificação otimizada de número primo e sequência de Fibonacci iterativa.

## 📖 Conceito (Aprenda antes de codar)
Dominar laços significa saber traduzir definições matemáticas em algoritmos enxutos, rápidos e seguros quanto aos tipos de dados:

1. **Fatorial ($n!$)**: produto de todos os inteiros de `1` até `n` (por definição, `0! = 1`). Como cresce muito rápido (`13!` já ultrapassa os 2,14 bilhões do `int`), sempre acumulamos o produto em um **`long`** inicializado com `1L` (nunca `0L`, senão toda multiplicação daria zero!).
2. **Número Primo**: inteiro `n >= 2` divisível apenas por `1` e por ele mesmo. Em vez de testar divisores até `n - 1`, basta testar `d` enquanto **`d * d <= n`** (até $\sqrt{n}$): se `n` tiver algum divisor maior que sua raiz quadrada, obrigatoriamente terá um par menor ou igual a ela!
3. **Sequência de Fibonacci**: começa em `0, 1` e cada próximo termo é a soma dos dois anteriores (`0, 1, 1, 2, 3, 5, 8, 13...`). Com um laço e três variáveis (`atual`, `proximo`, `soma`), calculamos qualquer termo em tempo linear sem travar a memória!

```java
// Teste de primalidade otimizado até a raiz quadrada:
static boolean ehPrimo(int n) {
    if (n < 2) return false;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return false; // Achou divisor: não é primo!
    }
    return true;
}
```

## 📝 O que fazer
1. Implemente `static long calcularFatorial(int n)` retornando o fatorial de `n` (lembrando que `0! = 1`).
2. Implemente `static boolean ehPrimo(int n)` retornando `true` apenas se `n >= 2` e não possuir divisores entre `2` e `raiz(n)` (`d * d <= n`).
3. Implemente `static String gerarFibonacci(int termos)` usando `StringBuilder` para retornar os primeiros `termos` números da sequência separados por espaço (começando em `0 1 ...`).
4. No `main`, exiba `0!`, `10!`, a lista de primos de `1` a `20`, os testes de primalidade para `91` (`7 x 13`, pegadinha clássica!) e `97`, e os `8` primeiros termos de Fibonacci exatamente como no resultado esperado.

## 💡 Dica
Na sequência de Fibonacci, a cada volta você anexa `atual` ao `StringBuilder` e avança a janela com: `int soma = atual + proximo; atual = proximo; proximo = soma;`.

## ✅ Resultado esperado
```text
Fatorial de 0: 1
Fatorial de 10: 3628800
Primos ate 20: 2 3 5 7 11 13 17 19
91 eh primo? false
97 eh primo? true
Fibonacci (8 termos): 0 1 1 2 3 5 8 13
```

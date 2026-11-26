# Exercício 51 — Laço `for` Clássico — Contagens Progressivas e Regressivas

## 🎯 Objetivo
Dominar a anatomia do laço `for` clássico (inicialização, condição de parada e passo de atualização) para construir contagens progressivas, saltos personalizados e contagens regressivas sem erros de fronteira.

## 📖 Conceito (Aprenda antes de codar)
Até aqui você escreveu códigos que executam instruções uma única vez ou tomam decisões com `if/else` e `switch`. Porém, no mundo real, programas precisam processar dezenas, milhares ou milhões de repetições. Quando **sabemos de antemão onde a contagem começa, onde termina e de quanto em quanto avança**, a ferramenta ideal em Java é o laço `for` clássico.

O cabeçalho do `for` concentra três responsabilidades separadas por ponto e vírgula: `for (inicialização; condição; passo)`. A **inicialização** (`int i = 1`) roda uma única vez antes da primeira volta e declara uma variável cujo escopo existe apenas dentro do laço. Antes de cada volta, o Java avalia a **condição booleana** (`i <= 5`): se for `true`, executa o bloco; se for `false`, encerra o laço imediatamente. Ao final de cada volta, executa o **passo** (`i++`, `i += 2` ou `i--`) e volta a testar a condição.

```java
// Progressivo de 1 até 3 (passo +1)
for (int i = 1; i <= 3; i++) {
    System.out.print(i + " "); // 1 2 3 
}
System.out.println();

// Regressivo de 3 até 1 (passo -1): atenção ao >= e ao i--!
for (int i = 3; i >= 1; i--) {
    System.out.print(i + " "); // 3 2 1 
}
```

Repare como o operador relacional que você aprendeu no Módulo 3 trabalha em conjunto com o passo: em contagens crescentes usamos `<` ou `<=` com incremento (`i++` ou `i += k`); em contagens regressivas usamos `>` ou `>=` com decremento (`i--`). Inverter o passo (usar `i++` quando a condição é `i >= 1`) cria um **loop infinito** até estourar o limite do `int`!

## 📝 O que fazer
1. No método `main`, imprima na primeira linha `"Progressiva: "` seguida dos números de `1` até `5` separados por espaço (sem espaço sobrando no final), usando um laço `for` com passo `i++`.
2. Na segunda linha, imprima `"Pares (0 a 10): "` seguida dos números pares de `0` até `10` (`0 2 4 6 8 10`), usando um laço `for` cujo passo salte de 2 em 2 (`i += 2`).
3. Na terceira linha, imprima `"Regressiva: "` seguida da contagem regressiva de `5` até `1` (`i--`) e finalize a mesma linha com `"Decolar!"`.

## 💡 Dica
Para evitar espaço extra no final da linha, você pode imprimir um espaço antes de cada número exceto o primeiro (ou imprimir `i + " "` quando `i < limite` e apenas `i` no último elemento). Na contagem regressiva até `1`, já pode imprimir `i + " "` em todas as voltas porque `"Decolar!"` vem logo depois!

## ✅ Resultado esperado
```text
Progressiva: 1 2 3 4 5
Pares (0 a 10): 0 2 4 6 8 10
Regressiva: 5 4 3 2 1 Decolar!
```

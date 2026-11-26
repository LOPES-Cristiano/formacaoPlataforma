# Exercício 08 — Pegadinha #1 (Caça-Bug) — Divisão Inteira (5 / 2) e Concatenação Acidental ("Total: " + 10 + 5)

## 🎯 Objetivo
Identificar e corrigir dois dos bugs lógicos mais clássicos do Java: o descarte decimal na divisão entre dois `int` e a concatenação em cascata com `String`.

## 📖 Conceito (Aprenda antes de codar)
Nem todo bug impede o código de compilar: os piores são aqueles em que o programa roda "feliz" e entrega números errados no relatório! Veja o **Bug #1 (Divisão Inteira)**: quando você escreve `double media = 5 / 2;`, muitos iniciantes esperam `2.5` porque a variável à esquerda é `double`. Porém, a JVM avalia primeiro a expressão à direita (`5 / 2`). Como `5` é `int` e `2` é `int`, o bytecode executado é `idiv` (divisão inteira), que descarta a parte fracionária na hora e gera `2`. Só depois esse `2` vira `2.0` ao entrar na variável `double`! Para que a divisão seja real (`ddiv`), **pelo menos um dos operandos precisa ser `double` antes da barra `/`** (ex.: `(double) pontos / partidas`).

Agora veja o **Bug #2 (Concatenação Acidental)**: o operador `+` no Java tem dupla personalidade — ele soma números, mas **concatena textos** se qualquer um dos lados for uma `String`. Como `+` é avaliado estritamente da esquerda para a direita, na expressão `"Taxas: " + 10 + 5` acontece o seguinte:
1. Primeiro passo: `"Taxas: " + 10` junta texto com número e vira a `String` `"Taxas: 10"`.
2. Segundo passo: `"Taxas: 10" + 5` vê uma `String` na esquerda de novo e gruda o `5` no final, produzindo `"Taxas: 105"` em vez de `"Taxas: 15"`!

Observe como corrigir ambos de forma limpa:

```java
public class PlacarCorrigido {
    public static void main(String[] args) {
        int gols = 7;
        int jogos = 2;

        double mediaErrada = gols / jogos;          // 7 / 2 = 3 -> vira 3.0 (BUG!)
        double mediaCerta = (double) gols / jogos;  // 7.0 / 2 = 3.5 (CORRETO!)

        System.out.println("Media: " + mediaCerta);
        System.out.println("Soma: " + (10 + 20));   // Parenteses somam 30 antes de virar texto!
    }
}
```

## 📝 O que fazer
1. Execute ou inspecione o código inicial de `Exercicio08.java` e repare que ele está imprimindo `2.0` e `Taxas: 105` por causa das duas pegadinhas.
2. Corrija o cálculo de `media` convertendo `pontos` para `(double)` antes da divisão por `partidas`.
3. Corrija o `System.out.println` das taxas envolvendo `frete + seguro` entre parênteses `(frete + seguro)` para somar `15` antes de concatenar.

## 💡 Dica
Cuidado com `(double) (pontos / partidas)`! Se colocar os parênteses em volta da divisão inteira, a divisão `5 / 2` ainda acontece primeiro como `int` (`2`) e o `(double)` só transforma `2` em `2.0` tarde demais. O cast deve atuar em um dos operandos: `(double) pontos / partidas`.

## ✅ Resultado esperado
```text
Media por partida: 2.5
Taxas: 15
```

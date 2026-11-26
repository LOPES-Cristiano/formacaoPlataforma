# Exercício 10 — Conversão de Tipos — Casting Implícito vs Explícito ((int) 19.99)

## 🎯 Objetivo
Compreender conversões de alargamento (*widening*) e estreitamento (*narrowing*) entre tipos primitivos e diferenciar truncamento `(int)` de arredondamento `Math.round`.

## 📖 Conceito (Aprenda antes de codar)
Nem sempre os tipos das variáveis em uma operação são iguais. O Java classifica as conversões entre tipos numéricos primitivos em dois sentidos:
1. **Casting Implícito (*Widening* / Alargamento)**: ocorre quando copiamos um tipo menor para um tipo maior compatível (`byte -> short -> int -> long -> double`). Como uma caixa de 64 bits comporta qualquer valor de 32 bits sem risco de perder informação, o compilador converte automaticamente (ex.: `int km = 42; double exato = km;` vira `42.0`).
2. **Casting Explícito (*Narrowing* / Estreitamento)**: ocorre no sentido inverso, do maior para o menor (`double -> int` ou `long -> short`). O compilador se recusa a fazer isso em silêncio porque pode haver perda de dados. Você precisa assumir a responsabilidade escrevendo o tipo de destino entre parênteses: `(int) preco`.

Atenção máxima ao comportamento na JVM: **fazer `(int) 19.99` NÃO arredonda para `20`**! A instrução de bytecode `d2i` simplesmente **decapita (trunca)** tudo o que vem depois do ponto decimal, restando `19`. Se a regra de negócio exigir arredondamento matemático para o inteiro mais próximo (`.5` para cima), você deve usar `Math.round(valor)`:

```java
public class ConversaoMedidas {
    public static void main(String[] args) {
        int caixas = 15;
        double pesoEstimado = caixas; // Widening automatico: 15.0

        double notaCalculada = 8.85;
        int notaTruncada = (int) notaCalculada;          // Corta a casa decimal: 8
        long notaArredondada = Math.round(notaCalculada); // Arredonda para o mais proximo: 9

        System.out.println("Truncada: " + notaTruncada + " | Arredondada: " + notaArredondada);
    }
}
```

## 📝 O que fazer
1. A partir de `int distanciaKm = 42;`, faça uma conversão implícita atribuindo-a a `double distanciaExata = distanciaKm;`.
2. A partir de `double precoBruto = 19.99;`, extraia a parte inteira truncada usando casting explícito: `int parteInteira = (int) precoBruto;`.
3. Arredonde `precoBruto` para o inteiro mais próximo usando `long precoArredondado = Math.round(precoBruto);`.
4. Imprima os três resultados seguindo os rótulos exatos do resultado esperado.

## 💡 Dica
`Math.round` sobre um `double` retorna um `long` (porque um `double` grande poderia estourar um `int`!). E cuidado redobrado ao fazer narrowing para tipos minúsculos como `(byte) 130`: como `130` passa de `127`, os bits dão a volta e viram `-126`!

## ✅ Resultado esperado
```text
Conversao implicita (double): 42.0
Casting explicito truncado (int): 19
Arredondado com Math.round: 20
```

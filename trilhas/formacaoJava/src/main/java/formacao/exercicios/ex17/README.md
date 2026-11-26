# Exercício 17 — Autoboxing e Unboxing na Prática

## 🎯 Objetivo
Entender como o compilador converte automaticamente primitivos em Wrappers (*Autoboxing*) e Wrappers de volta em primitivos (*Unboxing*) ao usar coleções.

## 📖 Conceito (Aprenda antes de codar)
Antigamente, trabalhar com Wrappers e coleções em Java exigia conversões manuais verbosas em todas as linhas. A partir do Java 5, o compilador passou a realizar duas traduções automáticas no bytecode:
- **Autoboxing (Empacotamento automático)**: quando você atribui um primitivo onde se espera um Wrapper (ex.: `Integer nota = 80;` ou `lista.add(80);`), o compilador reescreve silenciosamente para `Integer.valueOf(80)`.
- **Unboxing (Desempacotamento automático)**: quando você usa um Wrapper em uma conta aritmética ou o atribui a um primitivo (ex.: `int soma = notaA + notaB;`), o compilador reescreve para `notaA.intValue() + notaB.intValue()`.

Saber que esse "açúcar sintático" existe por trás dos panos é libertador: você escreve código limpo usando `List<Integer>` como se fossem números comuns, mas entende exatamente quais métodos (`valueOf` e `intValue`) a JVM está executando nos bastidores!

```java
import java.util.ArrayList;
import java.util.List;

public class CarrinhoPesos {
    public static void main(String[] args) {
        List<Double> pesos = new ArrayList<>();
        pesos.add(1.5); // Autoboxing: 1.5 (double) -> Double.valueOf(1.5)
        pesos.add(2.0);

        double pesoTotal = pesos.get(0) + pesos.get(1); // Unboxing: .doubleValue() + .doubleValue()
        System.out.println("Peso total: " + pesoTotal + " kg");
    }
}
```

## 📝 O que fazer
1. Crie uma `List<Integer> pontuacoes = new ArrayList<>();` e adicione os inteiros `80`, `90` e `100` (aproveitando o autoboxing).
2. Desempacote os três elementos somando-os em uma variável primitiva `int soma = pontuacoes.get(0) + pontuacoes.get(1) + pontuacoes.get(2);`.
3. Calcule a média e guarde em um Wrapper `Double media = soma / 3.0;` (autoboxing do resultado `double`).
4. Imprima a quantidade de itens (`pontuacoes.size()`), a `soma` e a `media` conforme o resultado esperado.

## 💡 Dica
Repare que operadores matemáticos (`+`, `-`, `*`, `/`) não existem para objetos em Java: sempre que você soma dois `Integer`, a JVM desempacota ambos para `int`, faz a soma na CPU e, se a variável de destino for `Integer`, empacota o resultado de novo!

## ✅ Resultado esperado
```text
Itens na lista: 3
Soma (unboxing): 270
Media (autoboxing): 90.0
```

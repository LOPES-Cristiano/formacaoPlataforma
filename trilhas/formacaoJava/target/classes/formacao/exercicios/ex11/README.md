# Exercício 11 — Pegadinha #2 (Caça-Bug) — Estouro Silencioso (Integer Overflow) e Math.addExact

## 🎯 Objetivo
Detectar o bug silencioso de estouro binário (*Integer Overflow*) quando um `int` ultrapassa `2.147.483.647` e proteger a operação com `Math.addExact` e `long`.

## 📖 Conceito (Aprenda antes de codar)
O que acontece na memória quando uma variável `int` está no seu limite máximo (`Integer.MAX_VALUE = 2_147_483_647`) e você soma `+ 1`? Muitos iniciantes acham que o Java lança um erro automático ou trava no limite máximo. Na realidade, **nenhum erro é lançado**: o resultado vira silenciosamente **`-2_147_483_648`** (um número negativo gigante)! Esse caso ficou mundialmente famoso quando o contador de visualizações do clipe *Gangnam Style* estourou o `int` de 32 bits no YouTube.

O motivo está na representação binária de **complemento de dois**: nos 32 bits de um `int`, o bit mais à esquerda é o bit de sinal (`0` positivo, `1` negativo). `2_147_483_647` em binário é `01111111_11111111_11111111_11111111`. Somar `1` empurra o vai-um para o bit de sinal, virando `10000000_00000000_00000000_00000000`, que representa exatamente `Integer.MIN_VALUE`!

Para nunca deixar seu sistema financeiro ou contador mentir em silêncio, o Java oferece duas armas essenciais:
1. `Math.addExact(a, b)` (e `multiplyExact`, `subtractExact`): em vez de girar para negativo em silêncio, lança imediatamente uma `ArithmeticException: integer overflow`.
2. Promover pelo menos o primeiro operando para `long` **antes** da soma (`(long) a + b`), ampliando a conta para 64 bits:

```java
public class DefesaOverflow {
    public static void main(String[] args) {
        int estoque = 2_147_483_647;
        try {
            int tentativa = Math.addExact(estoque, 10);
            System.out.println(tentativa);
        } catch (ArithmeticException e) {
            System.out.println("Overflow bloqueado!");
        }
        long estoqueReal = (long) estoque + 10; // Soma em 64 bits: 2147483657
        System.out.println("Valor correto: " + estoqueReal);
    }
}
```

## 📝 O que fazer
1. Observe no código inicial de `Exercicio11.java` que `visualizacoesAtuais + novasVisualizacoes` estoura o `int` e gera um número negativo absurdo (`-2147483556`).
2. Substitua a impressão bugada por um bloco `try / catch (ArithmeticException e)` que chame `Math.addExact(visualizacoesAtuais, novasVisualizacoes)` e, no `catch`, imprima `Alerta: estouro de int detectado!`.
3. Calcule a soma segura convertendo para 64 bits antes de somar (`long totalCorreto = (long) visualizacoesAtuais + novasVisualizacoes;`) e imprima `Total seguro (long): 2147483740`.

## 💡 Dica
Atenção à ordem do cast na soma em 64 bits: escrever `(long) (visualizacoesAtuais + novasVisualizacoes)` NÃO resolve o bug, porque a soma dentro dos parênteses ainda ocorre em `int` e já nasce negativa antes de virar `long`! O `(long)` precisa vir colado no primeiro operando: `(long) visualizacoesAtuais + novasVisualizacoes`.

## ✅ Resultado esperado
```text
Alerta: estouro de int detectado!
Total seguro (long): 2147483740
```

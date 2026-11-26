# Exercício 32 — switch Clássico (Bug de Fall-Through sem break) vs switch Moderno (->)

## 🎯 Objetivo
Compreender o clássico bug de queda livre (*fall-through*) por esquecimento do `break` no `switch` legado e refatorá-lo para o `switch` moderno com seta (`->`).

## 📖 Conceito (Aprenda antes de codar)
Herdado da linguagem C dos anos 1970, o `switch` tradicional com dois-pontos (`case 1:`) possui um comportamento traiçoeiro chamado **fall-through (queda em cascata)**: os `case` funcionam apenas como etiquetas de salto! Se você esquecer de escrever `break;` ao final de um `case`, a execução **cai direto para dentro de todos os `case` seguintes** até encontrar um `break` ou o fim do bloco, sobrescrevendo suas variáveis silenciosamente!

A partir do Java 14 (e padrão absoluto no Java 25), a linguagem introduziu a sintaxe moderna com **seta (`case X ->`)**:
1. **Zero fall-through acidental**: apenas o código à direita da seta `->` daquele `case` executa — **não precisa nem existe `break`**!
2. **Múltiplos valores na mesma linha**: você agrupa casos equivalentes separando por vírgula (`case "SAB", "DOM" -> ...`), com clareza visual impecável.

Compare a diferença gritante de segurança:

```java
public class AgendaAtendimento {
    public static void main(String[] args) {
        String dia = "SAB";

        // Switch moderno do Java 25: sem break, sem risco de fall-through, casos agrupados com virgula!
        switch (dia) {
            case "SEG", "TER", "QUA", "QUI", "SEX" -> System.out.println("Expediente comercial");
            case "SAB", "DOM" -> System.out.println("Plantao de fim de semana");
            default -> System.out.println("Dia invalido");
        }
    }
}
```

## 📝 O que fazer
1. Observe o código inicial de `Exercicio32.java`: `codigoPlano` vale `2` (Plano Profissional), mas como esqueceram os `break;` no `switch` antigo, ele atropela o `case 3` e o `default`, terminando como `"Plano Desconhecido"`!
2. Refatore o `switch (codigoPlano)` para a sintaxe moderna com seta (`->`), definindo `1 -> "Plano Basico"`, `2 -> "Plano Profissional"`, `3 -> "Plano Enterprise"` e `default -> "Plano Desconhecido"`.
3. Crie um segundo `switch (diaSemana)` moderno agrupando com vírgula `"SEG", "TER", "QUA", "QUI", "SEX" -> "Suporte 08h as 18h"` e `"SAB", "DOM" -> "Suporte Plantao 24h"` (com `default -> "Dia invalido"`), imprimindo ambas as linhas.

## 💡 Dica
Atenção para não misturar os dois estilos dentro do mesmo `switch`: ou todos os ramos usam `:` clássico, ou todos usam `->` moderno (misturar `:` e `->` no mesmo `switch` não compila!). Prefira sempre `->` em código novo Java 25.

## ✅ Resultado esperado
```text
Plano contratado: Plano Profissional
Janela de atendimento (DOM): Suporte Plantao 24h
```

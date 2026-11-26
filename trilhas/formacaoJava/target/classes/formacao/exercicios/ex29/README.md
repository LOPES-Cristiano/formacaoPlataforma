# Exercício 29 — Pegadinha #8 (Caça-Bug) — Avaliação de Curto-Circuito (texto != null && !texto.isBlank())

## 🎯 Objetivo
Dominar a avaliação em curto-circuito da esquerda para a direita no `&&` e corrigir validações de texto que quebram com `NullPointerException` ou aceitam espaços vazios.

## 📖 Conceito (Aprenda antes de codar)
Por que `&&` e `||` são chamados de operadores de **curto-circuito (*short-circuit*)**? Porque a JVM avalia a expressão estritamente **da esquerda para a direita** e **para imediatamente** assim que o resultado final já está decidido!
- No `A && B`: se `A` já deu `false`, é impossível o `&&` dar `true`. Então a JVM **nem encosta em `B`**!
- No `A || B`: se `A` já deu `true`, o `||` já está garantido como `true`. Então `B` também é ignorado!

Esse comportamento funciona como um guarda-costas na validação de objetos: quando escrevemos **`texto != null && !texto.isBlank()`**, se `texto` for `null`, o lado esquerdo (`texto != null`) dá `false` e o curto-circuito **protege o lado direito de ser chamado**, evitando `NullPointerException`! Porém, dois deslizes destroem essa proteção:
1. **Inverter a ordem** (`!texto.isBlank() && texto != null`): chama `.isBlank()` em `null` antes de checar!
2. **Usar `&` simples** (`texto != null & !texto.isBlank()`): o `&` simples **não tem curto-circuito**, forçando a execução do lado direito mesmo quando `texto` é `null`!

Aproveite também para conhecer a diferença entre `.isEmpty()` e `.isBlank()` (adicionado no Java 11): `"   ".isEmpty()` dá `false` (há 3 caracteres de espaço!), enquanto `"   ".isBlank()` dá `true` (pois só há espaços em branco, sem conteúdo útil):

```java
public class GuardaDeCurtoCircuito {
    public static void main(String[] args) {
        String observacao = null;
        String apenasEspacos = "    ";

        boolean obsPreenchida = observacao != null && !observacao.isBlank();       // false, sem NPE!
        boolean espacosValidos = apenasEspacos != null && !apenasEspacos.isBlank(); // false!

        System.out.println("Obs: " + obsPreenchida + " | Espacos: " + espacosValidos);
    }
}
```

## 📝 O que fazer
1. Analise `Exercicio29.java`: `cupomNulo` quebra com `NullPointerException` porque `!cupomNulo.isBlank()` vem antes da checagem `!= null`, e `cupomEspacos` (`"   "`) passa como válido por usar `.isEmpty()` em vez de `.isBlank()`!
2. Corrija `cupom1Valido` colocando a guarda `cupomNulo != null` à esquerda seguida de `&& !cupomNulo.isBlank()`.
3. Corrija `cupom2Valido` trocando `&` simples por `&&` e `.isEmpty()` por `.isBlank()`, e confira também `cupom3Valido` (`"JAVA25"`).

## 💡 Dica
Sempre que validar uma `String` opcional vinda de formulário ou API, decore o idioma na ponta dos dedos: `valor != null && !valor.isBlank()`. Primeiro garante que o objeto existe na Heap, depois pergunta se ele tem texto útil!

## ✅ Resultado esperado
```text
Cupom 1 (null) valido? false
Cupom 2 (apenas espacos) valido? false
Cupom 3 (JAVA25) valido? true
```

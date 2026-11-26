# Exercício 69 — Ordenando Objetos com `Comparator.comparing` e `.thenComparing`

## 🎯 Objetivo
Ordenar listas de objetos por múltiplos critérios encadeados (decrescente e crescente com desempate) utilizando a API fluente de `Comparator`.

## 📖 Conceito (Aprenda antes de codar)
Quando ordenamos `List<Integer>` ou `List<String>`, o Java já conhece a "ordem natural" numérica ou alfabética. Porém, diante de uma `List<Candidato>`, qual vem primeiro: maior nota, menor idade ou ordem alfabética do nome? Em vez de implementar algoritmos manuais de ordenação (*Bubble Sort*), passamos uma régua de comparação (**`Comparator<T>`**) para `lista.sort(comparador)`.

No Java moderno, construímos comparadores legíveis como frases em inglês encadeando métodos estáticos e *Method References* (`Classe::getMetodo`):
- `Comparator.comparingDouble(Candidato::getNota).reversed()`: ordena pela maior nota primeiro (decrescente).
- `.thenComparingInt(Candidato::getIdade)`: se empatar na nota, desempata pela menor idade (crescente).
- `.thenComparing(Candidato::getNome)`: se empatar também na idade, desempata pelo nome em ordem alfabética!

```java
candidatos.sort(
    Comparator.comparingDouble(Candidato::getNota).reversed()
              .thenComparingInt(Candidato::getIdade)
              .thenComparing(Candidato::getNome)
);
```

Atenção a uma armadilha sutil: chame `.reversed()` **imediatamente após** `Comparator.comparingDouble(...)` (antes do `.thenComparingInt`), para inverter **apenas a nota** e não inverter toda a cadeia anterior!

## 📝 O que fazer
1. Crie uma `List<Candidato>` mutável contendo: `("Carlos", 88.5, 29)`, `("Ana", 95.0, 24)`, `("Bruno", 88.5, 22)` e `("Diana", 95.0, 21)`.
2. Ordene a lista com `candidatos.sort(...)` aplicando: 1º maior `nota` (decrescente), 2º menor `idade` (crescente) e 3º `nome` alfabético.
3. Imprima o cabeçalho `"=== Classificacao Final ==="` e percorra a lista ordenada imprimindo a colocação (`1` a `4`) com `Locale.US` no formato `"%d. %s - Nota: %.1f (%d anos)%n"`.

## 💡 Dica
Prefira `comparingInt` e `comparingDouble` em vez de `comparing` genérico quando o atributo for primitivo (`int`, `double`): além de mais claro, evita *autoboxing* desnecessário durante a ordenação!

## ✅ Resultado esperado
```text
=== Classificacao Final ===
1. Diana - Nota: 95.0 (21 anos)
2. Ana - Nota: 95.0 (24 anos)
3. Bruno - Nota: 88.5 (22 anos)
4. Carlos - Nota: 88.5 (29 anos)
```

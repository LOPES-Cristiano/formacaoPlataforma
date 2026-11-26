# Exercício 74 — Desafio de Estruturas de Dados — Catálogo Indexado de Alta Performance

## 🎯 Objetivo
Combinar `Map`, `Set`, `List` e `Comparator` em uma arquitetura coesa de catálogo em memória com busca $O(1)$, tags sem duplicatas e ranking ordenado.

## 📖 Conceito (Aprenda antes de codar)
No Desafio de Fechamento do Módulo 6, você vai pensar como um arquiteto de software escolhendo **a estrutura de dados certa para cada responsabilidade** dentro do mesmo sistema:

- **Índice primário (`Map<String, Curso>`)**: garante cadastro único por código e busca instantânea em $O(1)$ sem precisar percorrer listas com `for`.
- **Tags únicas (`Set<String>` com `LinkedHashSet`)**: dentro de cada `Curso`, impede tags duplicadas automaticamente preservando a ordem em que foram adicionadas.
- **Visão ordenada sob demanda (`List<Curso>` + `Comparator`)**: quando precisamos de um relatório ordenado por carga horária, copiamos `mapa.values()` para uma `new ArrayList<>(...)` e aplicamos `.sort(...)`!

```java
List<Curso> ranking = new ArrayList<>(indicePorCodigo.values());
ranking.sort(
    Comparator.comparingInt(Curso::getCargaHoraria).reversed()
              .thenComparing(Curso::getCodigo)
);
```

Combinar `Map` + `Set` + `List` dessa maneira é exatamente como caches em memória e motores de busca internos são construídos em aplicações Java corporativas.

## 📝 O que fazer
1. Complete na classe interna `CatalogoCursos` os métodos `salvar(Curso curso)` (inserindo no `Map` pelo código), `buscarPorCodigo(String codigo)` (busca direta no `Map`) e `listarPorCargaHorariaDecrescente()` (retornando uma `List<Curso>` ordenada pela maior `cargaHoraria` e desempatada por `codigo` alfabético).
2. No `main`, instancie `CatalogoCursos` e crie 3 cursos: `("JV25", "Java 25 Completo", 120)` com as tags `"backend"`, `"poo"`, `"backend"` (duplicada de propósito!); `("SQL10", "Banco de Dados SQL", 80)` com `"dados"`, `"sql"`; e `("ARQ30", "Arquitetura Limpa", 120)` com `"arquitetura"`, `"poo"`.
3. Salve os 3 cursos no catálogo e realize duas buscas por código: `"JV25"` (imprimindo título e tags deduplicadas) e `"COB99"` (imprimindo `"Nao localizado"`).
4. Imprima `"=== Ranking por Carga Horaria ==="` seguido da lista ordenada no formato `"%s - %s (%dh) | Tags: %s%n"`.

## 💡 Dica
Note como ``ARQ30`` e ``JV25`` empatam em `120h`: graças ao `.thenComparing(Curso::getCodigo)`, `ARQ30` aparece antes de `JV25` de maneira 100% determinística!

## ✅ Resultado esperado
```text
Consulta JV25: Java 25 Completo | Tags: [backend, poo]
Consulta COB99: Nao localizado
=== Ranking por Carga Horaria ===
ARQ30 - Arquitetura Limpa (120h) | Tags: [arquitetura, poo]
JV25 - Java 25 Completo (120h) | Tags: [backend, poo]
SQL10 - Banco de Dados SQL (80h) | Tags: [dados, sql]
```

# Exercício 67 — Conjuntos Únicos com `Set` (Deduplicação, União e Interseção)

## 🎯 Objetivo
Eliminar duplicatas instantaneamente e realizar operações matemáticas de conjuntos (pertinência $O(1)$, união, interseção e diferença) usando `Set`.

## 📖 Conceito (Aprenda antes de codar)
Um `Set` é uma coleção nativa de **valores únicos** que preserva a ordem de inserção e realiza buscas de pertinência (`.has(valor)`) em tempo médio constante $O(1)$ — muito mais eficiente do que chamar `array.includes(valor)` ($O(N)$) repetidas vezes em listas grandes.

Por rejeitar automaticamente valores repetidos, o idioma `[...new Set(listaComDuplicatas)]` tornou-se a maneira padrão em JavaScript de deduplicar arrays de strings ou números em uma única linha. Além disso, combinando `Set` com spread/filter (ou com os métodos modernos de conjunto do ES2025 no Node 22+, como `.union()`, `.intersection()` e `.difference()`), calculamos relações entre grupos com total clareza.

```js
const a = new Set(["Ana", "Bia"]);
const b = new Set(["Bia", "Caio"]);
const uniao = [...new Set([...a, ...b])];              // ["Ana", "Bia", "Caio"]
const comuns = [...a].filter((nome) => b.has(nome));   // ["Bia"]
```

## 📝 O que fazer
1. Deduplique `emailsBrutos` em um novo array `emailsUnicos` usando `[...new Set(emailsBrutos)]` e imprima `Emails unicos (3): ana@dev.br, bruno@dev.br, caio@dev.br`.
2. Crie os conjuntos `trilhaBackend = new Set(["Ana", "Bruno", "Caio", "Davi"])` e `trilhaCloud = new Set(["Bruno", "Davi", "Elena"])`, e verifique `.has("Caio")` em `trilhaBackend`.
3. Calcule os arrays `uniao` (todos os alunos das duas trilhas sem repetir), `intersecao` (alunos matriculados em **ambas**) e `apenasBackend` (alunos de Backend que **não** estão em Cloud).
4. Imprima as linhas de verificação conforme o resultado esperado.

## 💡 Dica
Atenção: para medir o tamanho de um `Set` (e de um `Map`), a propriedade chama-se **`.size`** (sem parênteses), e **não** `.length` (`meuSet.length` retorna `undefined`)! E lembre-se: dois objetos distintos `{ id: 1 }` e `{ id: 1 }` não são deduplicados automaticamente por `Set` porque possuem referências diferentes.

## ✅ Resultado esperado
```text
Emails unicos (3): ana@dev.br, bruno@dev.br, caio@dev.br
Caio em Backend: true
Uniao (5): Ana, Bruno, Caio, Davi, Elena
Intersecao (2): Bruno, Davi
Apenas Backend (2): Ana, Caio
```

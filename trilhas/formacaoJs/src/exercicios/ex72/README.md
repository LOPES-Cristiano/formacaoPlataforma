# Exercício 72 — Desafio de Estruturas de Dados — Motor de Busca, Ranking e Relatório

## 🎯 Objetivo
Integrar arrays declarativos, `Set` e `Map` para construir o motor analítico de uma plataforma de cursos com busca filtrada, alunos únicos e receita por área.

## 📖 Conceito (Aprenda antes de codar)
Em um sistema de catálogo real, nenhuma estrutura de dados trabalha isolada: escolhemos cada ferramenta de acordo com sua força algorítmica!
- **Arrays (`filter`, `toSorted`, `reduce`)** brilham ao filtrar critérios compostos e ordenar rankings de exibição.
- **`Set`** resolve a contagem de usuários ativos únicos quando um mesmo aluno aparece matriculado em múltiplos cursos diferentes.
- **`Map`** consolida métricas agregadas (como receita bruta e quantidade de matrículas) indexadas dinamicamente por área do conhecimento.

Combinar essas três estruturas transforma dados brutos desnormalizados em um painel executivo limpo, rápido e livre de mutações acidentais.

```js
const todosAlunos = cursos.flatMap((c) => c.alunos);
const alunosUnicos = new Set(todosAlunos);
console.log(todosAlunos.length, alunosUnicos.size);
```

## 📝 O que fazer
1. Crie a busca recomendada filtrando os `cursos` que contenham a tag `"node"` (`c.tags.includes("node")`) **e** tenham `nota >= 4.7`, ordenando por `nota` decrescente com `.toSorted()`. Imprima `Busca 'node' (>= 4.7): <titulos separados por " | ">`.
2. Calcule o total de matrículas somando `c.alunos.length` (ou usando `cursos.flatMap(c => c.alunos)`) e use um `Set` para descobrir quantos alunos **únicos** existem na plataforma. Imprima `Matriculas totais: X | Alunos unicos: Y`.
3. Construa um `Map` chamado `receitaPorCategoria` onde cada categoria acumula `c.preco * c.alunos.length`.
4. Imprima `--- Receita por Categoria ---` seguido de cada linha `- <categoria>: R$ <valor.toFixed(2)>` na ordem de inserção do `Map`.

## 💡 Dica
O método `cursos.flatMap((c) => c.alunos)` equivale a um `.map()` seguido de `.flat(1)`: ele achata todas as listas de alunos dos cursos em um único array plano, tornando `new Set(cursos.flatMap((c) => c.alunos))` incrivelmente conciso!

## ✅ Resultado esperado
```text
Busca 'node' (>= 4.7): APIs Escalaveis com Node | Testes Automatizados em Node
Matriculas totais: 8 | Alunos unicos: 6
--- Receita por Categoria ---
- Backend: R$ 1050.00
- Frontend: R$ 300.00
```

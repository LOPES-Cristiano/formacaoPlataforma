# Exercício 69 — Agrupamento Moderno com `Object.groupBy` / `Map.groupBy`

## 🎯 Objetivo
Agrupar coleções de objetos por critérios textuais com `Object.groupBy` e por referências de objetos de domínio com `Map.groupBy`.

## 📖 Conceito (Aprenda antes de codar)
Durante anos, agrupar listas em JavaScript exigia escrever `.reduce()` inicializando arrays vazios manualmente (`(acc[chave] ??= []).push(item)`). A partir do ES2024 (nativo no Node 21+), a linguagem ganhou dois métodos estáticos diretos e muito mais legíveis:

- `Object.groupBy(iteravel, item => chaveString)`: retorna um objeto (sem protótipo) onde cada chave aponta para o array de itens daquele grupo. Ideal quando os rótulos são strings ou símbolos.
- `Map.groupBy(iteravel, item => chaveQualquer)`: retorna um `Map` onde as chaves podem ser **objetos ricos**, números ou booleanos sem conversão para string!

```js
const tarefas = [{ tipo: "BUG", h: 1 }, { tipo: "FEAT", h: 5 }, { tipo: "BUG", h: 2 }];
const porTipo = Object.groupBy(tarefas, (t) => t.tipo);
console.log(porTipo.BUG.length); // 2
```

## 📝 O que fazer
1. Agrupe `chamados` por `c.prioridade` usando `Object.groupBy(chamados, (c) => c.prioridade)` em `porPrioridade`.
2. Imprima a quantidade de chamados nas prioridades `ALTA`, `MEDIA`, `BAIXA` e também na prioridade inexistente `CRITICA` (tratando ausência com `?.length ?? 0`).
3. Usando os objetos de referência `faixaRapida` e `faixaPadrao`, agrupe `chamados` com `Map.groupBy` retornando `faixaRapida` quando `c.horas <= 2` e `faixaPadrao` caso contrário.
4. Percorra o `Map` resultante imprimindo `<faixa.rotulo>: <lista de titulos separados por ", ">`.

## 💡 Dica
Grupos sem nenhum representante **não são criados** no resultado de `Object.groupBy` (acessar `porPrioridade.CRITICA` retorna `undefined`, não `[]`!). Por isso, use sempre `porPrioridade.CRITICA?.length ?? 0` ou `porPrioridade.CRITICA ?? []` ao consultar grupos opcionais.

## ✅ Resultado esperado
```text
Prioridades -> ALTA: 2 | MEDIA: 1 | BAIXA: 1 | CRITICA: 0
SLA Rapido (<= 2h): Erro no login, Queda na API
SLA Padrao (> 2h): Ajuste visual, Duvida fiscal
```

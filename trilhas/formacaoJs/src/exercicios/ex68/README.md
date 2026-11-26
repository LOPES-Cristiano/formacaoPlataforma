# Exercício 68 — Dicionários com `Map` vs Objeto Literal (Chaves Dinâmicas e Contagem)

## 🎯 Objetivo
Utilizar `Map` para construir tabelas de frequência com chaves numéricas reais e associar metadados a referências de objetos sem colisão de chaves.

## 📖 Conceito (Aprenda antes de codar)
Objetos literais (`{}`) são excelentes para registros com chaves conhecidas, mas convertem **qualquer chave** (exceto `Symbol`) automaticamente em `string`. Se você usar números como chave (`obj[200] = 3`), a chave vira `"200"`; pior ainda, se usar objetos como chave (`obj[usuarioA] = ...`), todos viram a string `"[object Object]"`, colidindo e sobrescrevendo uns aos outros!

A estrutura `Map` é um dicionário dedicado de alta performance para inserções e remoções dinâmicas:
- Aceita **qualquer tipo de chave** sem coerção (números continuam `number`, objetos servem como chave por referência!).
- Informa a quantidade exata em `.size` em tempo $O(1)$ e é diretamente iterável com `for (const [chave, valor] of mapa)` na exata ordem de inserção.

```js
const acessos = new Map();
acessos.set(200, (acessos.get(200) ?? 0) + 1);
console.log(acessos.get(200), acessos.size); // 1, 1
```

## 📝 O que fazer
1. Crie `contagemHttp = new Map()` e percorra `codigosHttp` (`[200, 200, 404, 200, 500, 404]`) atualizando cada contagem com `.set(codigo, (contagemHttp.get(codigo) ?? 0) + 1)`.
2. Percorra `contagemHttp` com `for (const [codigo, total] of contagemHttp)` imprimindo `HTTP <codigo> (<typeof codigo>): <total>x` para comprovar que a chave continuou sendo `number`.
3. Crie `sessoesAtivas = new Map()` e associe `usuarioA` a `"token-abc"` e `usuarioB` a `"token-xyz"` usando os próprios objetos como chaves em `.set()`.
4. Imprima `Sessoes registradas: 2 | Token de Sofia: token-xyz` usando `sessoesAtivas.size` e `sessoesAtivas.get(usuarioB)`.

## 💡 Dica
Nunca acesse um `Map` usando colchetes `mapa[chave] = valor`! Isso criaria uma propriedade comum no objeto JS por fora da estrutura interna do `Map` (fazendo `mapa.size` continuar `0` e `mapa.get(chave)` retornar `undefined`). Use sempre `.set()`, `.get()`, `.has()` e `.delete()`!

## ✅ Resultado esperado
```text
HTTP 200 (number): 3x
HTTP 404 (number): 2x
HTTP 500 (number): 1x
Sessoes registradas: 2 | Token de Sofia: token-xyz
```

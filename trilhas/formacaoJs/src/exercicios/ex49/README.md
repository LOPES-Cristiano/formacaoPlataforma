# Exercício 49 — Laço `for` Clássico — Progressivo, Regressivo e Passo Customizado

## 🎯 Objetivo
Dominar as três expressões do laço `for` clássico (inicialização, condição de parada e atualização) para percorrer sequências crescentes, decrescentes e em saltos customizados.

## 📖 Conceito (Aprenda antes de codar)
O laço `for` clássico é a ferramenta mais explícita do JavaScript quando sabemos de antemão onde uma contagem começa, até onde ela vai e de quanto em quanto ela avança. Sua assinatura `for (inicializacao; condicao; atualizacao)` concentra todo o controle do ciclo em uma única linha, evitando que você esqueça de atualizar o contador no final do bloco.

A **inicialização** (`let i = 1`) roda apenas uma vez antes da primeira iteração e cria uma variável com escopo de bloco restrito ao laço. Antes de cada volta, a **condição** (`i <= 5`) é avaliada como booleano: enquanto for `true`, o corpo executa; assim que virar `false`, o laço encerra. Ao fim de cada volta, a **atualização** (`i++`, `i--` ou `i += 25`) prepara o próximo valor.

```js
// Crescente (+1), decrescente (-1) e salto customizado (+10)
for (let nivel = 1; nivel <= 3; nivel++) {
  console.log(`Subindo nivel ${nivel}`);
}

for (let seg = 3; seg >= 1; seg--) {
  console.log(`T-${seg}...`);
}

for (let progresso = 0; progresso <= 30; progresso += 10) {
  console.log(`Progresso: ${progresso}%`);
}
```

## 📝 O que fazer
1. Crie um primeiro laço `for` **progressivo** começando em `1` e indo até `4` (inclusive, de `1` em `1`), imprimindo `Etapa X` em cada volta.
2. Crie um segundo laço `for` **regressivo** começando em `3` e descendo até `1` (inclusive, de `1` em `1`), imprimindo `Contagem: X`. Logo após esse laço terminar, imprima `Disparo!`.
3. Crie um terceiro laço `for` com **passo customizado** começando em `0` e indo até `100` (inclusive), avançando de `25` em `25` (`+= 25`), imprimindo `Carga: X%`.

## 💡 Dica
Declare sempre a variável de controle com `let` (nunca `const`, pois ela muda a cada volta, e nunca sem palavra-chave para não vazar escopo global). Cuidado com a direção da condição: em laços regressivos use `>=` com `--`; usar `<=` com `--` ou esquecer o decremento pode causar zero execuções ou um laço infinito!

## ✅ Resultado esperado
```text
Etapa 1
Etapa 2
Etapa 3
Etapa 4
Contagem: 3
Contagem: 2
Contagem: 1
Disparo!
Carga: 0%
Carga: 25%
Carga: 50%
Carga: 75%
Carga: 100%
```

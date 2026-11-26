# Exercício 52 — Laços `while` e `do / while`

## 🎯 Objetivo
Aplicar o laço `while` quando a repetição depende de uma condição dinâmica prévia e o `do / while` quando pelo menos uma execução inicial é obrigatória.

## 📖 Conceito (Aprenda antes de codar)
Nem sempre sabemos quantas iterações serão necessárias antes de começar. Quando um processo deve continuar "enquanto houver saldo suficiente" ou "enquanto o servidor não responder", usamos o laço `while (condicao)`. Ele avalia a condição **antes** da primeira volta: se ela já nascer `false`, o bloco não executa nenhuma vez.

O `do { ... } while (condicao);` inverte essa ordem: primeiro executa o bloco uma vez e só **depois** testa a condição de continuidade. Ele é ideal para rotinas de verificação inicial (healthcheck), leitura de entrada ou tentativas de sincronização que precisam rodar ao menos uma vez mesmo quando o sistema já está pronto.

```js
let bateria = 25;
while (bateria >= 10) {
  bateria -= 10; // executa enquanto houver pelo menos 10%
}

let checagens = 0;
const servicoAtivo = true;
do {
  checagens++; // executa 1 vez mesmo com servicoAtivo === true
} while (!servicoAtivo);
```

## 📝 O que fazer
1. Com `let estoque = 50` e `const pedidos = [18, 22, 15, 10]`, use um `while` que continue enquanto `indice < pedidos.length` **e** `estoque >= pedidos[indice]`.
2. Dentro do `while`, desconte `pedidos[indice]` do `estoque`, imprima `Pedido X atendido (Y un) | Restante: Z` (onde `X` é `indice + 1`) e incremente `indice`. Ao sair do `while`, imprima `Parada no pedido X: estoque insuficiente (Z un para Y un)`.
3. Em seguida, demonstre o `do / while`: com `let verificacoes = 0` e `const sistemaSincronizado = true`, execute um `do / while (!sistemaSincronizado)` incrementando `verificacoes` e imprima `Healthcheck inicial executado: X vez(es)`.

## 💡 Dica
Em todo laço `while`, confira se alguma variável testada na condição realmente muda dentro do bloco (`indice++` e `estoque -= ...`). Esquecer de avançar o índice quando o laço depende de um array trava o processo do Node.js em um loop infinito!

## ✅ Resultado esperado
```text
Pedido 1 atendido (18 un) | Restante: 32
Pedido 2 atendido (22 un) | Restante: 10
Parada no pedido 3: estoque insuficiente (10 un para 15 un)
Healthcheck inicial executado: 1 vez(es)
```

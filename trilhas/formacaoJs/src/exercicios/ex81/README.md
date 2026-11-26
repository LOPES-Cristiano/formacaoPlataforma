# Exercício 81 — Concorrência com `Promise.all` e `Promise.allSettled`

## 🎯 Objetivo
Disparar operações independentes em paralelo usando `Promise.all` (tudo ou nada) e `Promise.allSettled` (tolerância a falhas parciais).

## 📖 Conceito (Aprenda antes de codar)
Fazer três `await` independentes em sequência (`await a(); await b(); await c();`) soma os tempos de espera desnecessariamente! Quando as tarefas não dependem umas das outras, disparamos todas juntas em concorrência com combinadores estáticos de `Promise`:

- **`Promise.all([p1, p2, p3])` (*Tudo ou Nada*)**: aguarda todas resolverem e retorna os valores **na exata ordem do array de entrada** (mesmo que `p3` termine antes de `p1`!). Se **qualquer uma** rejeitar, o `Promise.all` falha imediatamente (*fail-fast*). Ideal quando todos os dados são obrigatórios (ex.: preço + estoque + frete no checkout).
- **`Promise.allSettled([p1, p2, p3])` (*Resiliência Parcial*)**: **nunca rejeita**! Aguarda todas terminarem e devolve objetos descritivos `{ status: "fulfilled", value }` ou `{ status: "rejected", reason }`. Ideal para disparos em lote (notificações por e-mail, SMS e push) onde a queda de um canal não deve cancelar os demais.

```js
const [frete, estoque] = await Promise.all([calcularFrete(), lerEstoque()]);
const envios = await Promise.allSettled([enviarEmail(), enviarSms()]);
```

## 📝 O que fazer
1. Na função `executar()`, dispare em paralelo `consultarPreco()`, `consultarFrete()` e `consultarPrazo()` com `Promise.all([...])`, desestruturando `[preco, frete, prazo]` e imprimindo `Checkout pronto -> Total: R$ 275.00 | Prazo: 3 dias uteis`.
2. Em seguida, dispare em paralelo `enviarCanal("Email", false)`, `enviarCanal("SMS", true)` e `enviarCanal("Push", false)` usando `Promise.allSettled([...])`.
3. Percorra os resultados do `allSettled`: se `r.status === "fulfilled"`, imprima `[OK] <r.value>`; se `r.status === "rejected"`, imprima `[FALHA] <r.reason.message>`.

## 💡 Dica
Repare que `consultarPrazo()` tem atraso menor (`5ms`) do que `consultarPreco()` (`20ms`), mas na desestruturação `const [preco, frete, prazo] = await Promise.all([...])` cada variável continua recebendo exatamente o retorno da sua posição correspondente!

## ✅ Resultado esperado
```text
Checkout pronto -> Total: R$ 275.00 | Prazo: 3 dias uteis
[OK] Email entregue
[FALHA] Gateway SMS indisponivel
[OK] Push entregue
```

# Exercício 29 — *Optional Chaining* (`?.`) — Navegando Propriedades Aninhadas Sem Quebrar

## 🎯 Objetivo
Navegar com segurança por objetos profundamente aninhados e métodos opcionais usando encadeamento opcional (`?.`) combinado com coalescência nula (`??`).

## 📖 Conceito (Aprenda antes de codar)
Se houvesse um ranking de erros que mais derrubam servidores Node.js e telas React em produção, o campeão disparado seria `TypeError: Cannot read properties of undefined (reading 'cidade')` (ou `Cannot read properties of null`). Ele acontece quando tentamos ler `pedido.entrega.endereco.cidade`, mas em pedidos digitais `pedido.entrega` veio `null`!

Antigamente era preciso escrever pirâmides defensivas horríveis: `pedido && pedido.entrega && pedido.entrega.endereco && pedido.entrega.endereco.cidade`. Desde o ES2020, o operador ***Optional Chaining* (`?.`)** resolve isso com elegância: a cada `?.`, o motor V8 verifica se o valor imediatamente à esquerda é `null` ou `undefined`. Se for, ele **interrompe a corrente na hora** (curto-circuito) e devolve `undefined` silenciosamente, sem lançar erro!

Ele funciona em três variações poderosas:
- Propriedades: `obj?.prop`
- Índices dinâmicos/arrays: `lista?.[0]`
- Chamada de métodos opcionais: `plugin.aoFinalizar?.()` (só invoca se `aoFinalizar` existir!)
E quando combinado com `??` ao final (`pedido.entrega?.endereco?.cidade ?? "Sem endereço"`), forma a dupla mais expressiva do JavaScript moderno.

```javascript
// Cenário análogo: lendo sensor opcional de uma estação meteorológica
const estacaoBasica = { nome: "Sul-01", pluviometro: null };

const chuvaMm = estacaoBasica.pluviometro?.leituraAtual?.mm ?? 0;
const calibrar = estacaoBasica.executarAutoteste?.() ?? "Autoteste indisponível";
console.log({ chuvaMm, calibrar }); // { chuvaMm: 0, calibrar: "Autoteste indisponível" }
```

## 📝 O que fazer
1. Mantenha os objetos `pedidoFisico` (com endereço em `"Curitiba"`) e `pedidoDigital` (com `entrega: null` e sem o método `emitirEtiquetaCorreios`).
2. Extraia `destinoFisico` e `destinoDigital` navegando com `?.entrega?.endereco?.cidade` e aplicando `?? "Entrega digital (sem frete físico)"`.
3. Chame de forma segura `pedidoDigital.emitirEtiquetaCorreios?.() ?? "Etiqueta dispensada"` em `statusEtiqueta` e imprima as três linhas.

## 💡 Dica
Não espalhe `?.` cegamente em propriedades que **deveriam ser obrigatórias** (como `pedido?.id` quando todo pedido válido precisa existir): usar `?.` onde não deveria haver `null` esconde bugs reais de integração. Use `?.` apenas nos elos realmente opcionais do domínio!

## ✅ Resultado esperado
```text
Destino pedido físico: Curitiba
Destino pedido digital: Entrega digital (sem frete físico)
Etiqueta pedido digital: Etiqueta dispensada
```

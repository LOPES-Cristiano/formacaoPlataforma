# Exercício 30 — Rate Limiter de Infraestrutura (Token Bucket)

## 🎯 Objetivo
Implementar um algoritmo **Token Bucket** para limitar taxa de requisições em um API Gateway ou Edge Proxy.

## 📖 Conceito (Aprenda antes de codar)
O **Token Bucket** permite pequenos picos (*burst*) controlados sem derrubar o backend:
- O balde tem capacidade máxima `capacidade`.
- Cada requisição consome 1 token. Se houver tokens (`tokens >= 1`), a requisição é permitida (`200`); senão, é bloqueada (`429 Too Many Requests`).
- Com o passar do tempo, `recarregar(qtd)` repõe tokens sem ultrapassar `capacidade`.

## 📝 O que fazer
Abra o arquivo `exercicio30.js` e complete os `// TODO:`:
1. Complete a classe `TokenBucket(capacidade)` iniciando `this.tokens = capacidade`.
2. `consumir()`: se `this.tokens > 0`, decremente 1 e retorne `200`; senão retorne `429`.
3. `recarregar(qtd)`: some `qtd` a `this.tokens` limitado a `Math.min(this.capacidade, this.tokens + qtd)`.

## 💡 Dica
Nunca deixe `this.tokens` ficar negativo nem maior que `this.capacidade`.

## ✅ Resultado esperado
```text
Req 1: 200
Req 2: 200
Req 3: 429
Apos recarga: 200
```

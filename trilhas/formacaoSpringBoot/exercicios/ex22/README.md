# Exercício 22 — Idempotência em Pagamentos (`Idempotency-Key` Contra Cobrança Duplicada)

## 🎯 Objetivo
Proteger um endpoint de pagamento contra cobranças duplicadas em retentativas de rede implementando controle por cabeçalho `Idempotency-Key` e validação de *fingerprint* do payload.

## 📖 Conceito (Aprenda antes de codar)
O cliente clica em "Pagar R$ 150,00" no celular dentro do metrô. A requisição `POST /pagamentos` chega ao seu **Spring Boot**, cobra o cartão, mas o sinal 4G cai **antes** da resposta `201` voltar ao celular! O aplicativo (ou o gateway de API) faz *retry* automático enviando o mesmo `POST` de novo. Sem **Idempotência**, o cliente é cobrado **duas vezes**!

Gigantes financeiros (Stripe, Adyen, API Pix do Banco Central) exigem o header HTTP `Idempotency-Key`:

```java
@PostMapping("/pagamentos")
public ResponseEntity<ReciboResponse> cobrar(
    @RequestHeader("Idempotency-Key") String idempotencyKey,
    @RequestBody @Valid PagamentoRequest req
) { ... }
```

Como o servidor trata essa chave?
1. **1ª vez da chave:** Processa a cobrança real, grava `(idempotencyKey -> fingerprintDoPedido + reciboGerado)` em tabela/Redis com índice `UNIQUE` e devolve o recibo.
2. **Retentativa com mesma chave + mesmo payload:** Não cobra de novo! Devolve exatamente o recibo original salvo.
3. **Mesma chave + payload DIFERENTE (erro de uso ou fraude):** Rejeita com `422 Unprocessable Entity` / `409 Conflict`!

## 📝 O que fazer
1. Em `PagamentoIdempotenteService.cobrar(String idempotencyKey, String pedidoId, BigDecimal valor)`: valide se `idempotencyKey == null || idempotencyKey.isBlank()`, lançando `IllegalArgumentException("Header Idempotency-Key obrigatorio")`.
2. Monte a impressão digital da requisição `String fingerprint = pedidoId + ":" + valor.toPlainString();` e consulte se `idempotencyKey` já existe no mapa `historico`.
3. Se já existir no `historico`: verifique se `salvo.fingerprint().equals(fingerprint)`. Se for **diferente**, lance `ConflitoIdempotenciaException("Chave reutilizada com payload divergente")`; se for **igual**, retorne um novo `ReciboPagamento(salvo.recibo().transacaoId(), pedidoId, valor, true)` **sem** incrementar `cobrancasExecutadasNoGateway`!
4. Se não existir no `historico`: incremente `++cobrancasExecutadasNoGateway`, gere `"TX-" + cobrancasExecutadasNoGateway`, crie `ReciboPagamento(..., false)`, salve no `historico` e retorne o recibo.

## 💡 Dica
Em produção com múltiplos pods Spring Boot rodando em paralelo, salve a `Idempotency-Key` em uma coluna `UNIQUE` no PostgreSQL ou com `SET key val NX EX 86400` no Redis — um `HashMap` em memória só enxerga um único pod! **Erro clássico de produção em Spring Boot:** verificar a `Idempotency-Key` sem conferir se o *payload* (valor/pedido) continua igual — um bug no frontend que reaproveita um UUID fixo acaba devolvendo o recibo do pedido antigo para uma compra nova!

## ✅ Resultado esperado
```text
1a chamada     -> transacao=TX-1 | pedido=PED-77 | valor=150.00 | cache=false
Retry de rede  -> transacao=TX-1 | pedido=PED-77 | valor=150.00 | cache=true
Reuso indevido -> 422 UNPROCESSABLE: Chave reutilizada com payload divergente
Total de cobrancas reais disparadas no cartao: 1
```

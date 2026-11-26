# Exercício 23 — Observabilidade — `/actuator/health` (Readiness) e Logs Estruturados com `traceId`

## 🎯 Objetivo
Implementar um agregador de saúde estilo `/actuator/health/readiness` (`200 UP` vs `503 DOWN`) e um logger estruturado com propagação de `traceId` (estilo SLF4J `MDC` / Micrometer).

## 📖 Conceito (Aprenda antes de codar)
Código em produção sem **Observabilidade** é pilotar avião no escuro! No ecossistema **Spring Boot**, dois pilares salvam plantões de madrugada:

1. **Spring Boot Actuator (`/actuator/health/readiness`):** Orquestradores como Kubernetes consultam periodicamente os *HealthIndicators* da aplicação (banco PostgreSQL, Redis, broker Kafka). Se o banco cair, o agregador muda o status geral para `DOWN` com HTTP `503 Service Unavailable`, e o Kubernetes para de enviar tráfego para aquele pod até ele se recuperar!
2. **Logs Estruturados com `traceId` (Micrometer Tracing + SLF4J `MDC`):** Com 2.000 clientes comprando ao mesmo tempo, linhas soltas no console se misturam. Um filtro de entrada gera ou lê o header `X-Trace-Id` (ex.: `trc-901a`) e injeta em todas as linhas de log daquela requisição:

```java
// No Spring Boot com SLF4J + MDC / Micrometer Tracing:
MDC.put("traceId", traceId);
log.info("Iniciando fechamento do pedido {}", pedidoId);
// Saida: [INFO] [traceId=trc-901a] [comp=PedidoService] Iniciando fechamento do pedido 42
```

## 📝 O que fazer
1. Em `ReadinessAggregator.verificarSaude(List<IndicadorSaude> indicadores)`, avalie cada indicador na ordem recebida guardando `(ind.componente(), status)` em um `LinkedHashMap<String, StatusSaude>`.
2. Se **todos** os indicadores retornarem `StatusSaude.UP`, retorne `new RespostaActuator(200, StatusSaude.UP, detalhes)`; se **pelo menos um** retornar `StatusSaude.DOWN`, retorne `new RespostaActuator(503, StatusSaude.DOWN, detalhes)`.
3. Em `LoggerEstruturado.registrar(String nivel, String traceId, String componente, String mensagem)`, trate `traceId` nulo ou `isBlank()` como `"sem-trace"` e retorne exatamente `"[" + nivel + "] [traceId=" + traceEfetivo + "] [comp=" + componente + "] " + mensagem`.

## 💡 Dica
Nunca logue dados sensíveis como senhas, números completos de cartão (PAN) ou tokens JWT dentro da mensagem de log — logs vão parar em servidores externos (Elastic/Datadog) acessados por dezenas de engenheiros! **Erro clássico de produção em Spring Boot:** expor `/actuator/**` aberto na internet pública sem Spring Security (inclusive `/actuator/env` ou `/actuator/heapdump`, vazando segredos da memória!). Exponha publicamente apenas `/actuator/health` sem detalhes sensíveis.

## ✅ Resultado esperado
```text
Health cenario 1 -> http=200 | status=UP | detalhes={postgres=UP, redis=UP}
Health cenario 2 -> http=503 | status=DOWN | detalhes={postgres=UP, redis=DOWN}
[INFO] [traceId=trc-7f3a] [comp=PedidoController] Recebido POST /api/pedidos
[WARN] [traceId=trc-7f3a] [comp=GatewayPix] Latencia acima de 800ms detectada
[ERROR] [traceId=sem-trace] [comp=JobNoturno] Falha ao sincronizar lote
```

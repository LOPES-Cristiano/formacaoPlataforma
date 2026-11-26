# Exercício 27 — Métricas Prometheus (Counter e Gauge)

## 🎯 Objetivo
Implementar um coletor mínimo de métricas compatível com o formato de exposição de texto do Prometheus (`Counter` e `Gauge`).

## 📖 Conceito (Aprenda antes de codar)
No **Prometheus**, os dois tipos mais usados são:
- **Counter**: valor cumulativo que só aumenta (ex: `http_requests_total`).
- **Gauge**: valor instantâneo que pode subir ou descer (ex: `active_connections`).
A exposição segue o padrão `nome_metrica valor` por linha.

## 📝 O que fazer
Abra o arquivo `exercicio27.js` e complete os `// TODO:`:
1. Complete a classe `MetricsRegistry`:
   - `incCounter(nome, valor = 1)`: incrementa o contador (ignore valores negativos).
   - `setGauge(nome, valor)`: define o valor atual do gauge.
   - `exportar()`: retorna as métricas ordenadas alfabeticamente no formato `<nome> <valor>`, uma por linha.

## 💡 Dica
Armazene as métricas em um objeto ou `Map` e use `Object.keys(...).sort()`.

## ✅ Resultado esperado
```text
active_connections 12
http_requests_total 3
```

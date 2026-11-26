// Exercício 27 — Métricas Prometheus (Counter e Gauge)
class MetricsRegistry {
  constructor() {
    this.metricas = {};
  }

  incCounter(nome, valor = 1) {
    // TODO: Se valor > 0, some ao contador atual (iniciando em 0)
  }

  setGauge(nome, valor) {
    // TODO: Defina o valor exato do gauge
  }

  exportar() {
    // TODO: Retorne linhas "<nome> <valor>" ordenadas por nome
    return "";
  }
}

const reg = new MetricsRegistry();
reg.incCounter("http_requests_total");
reg.incCounter("http_requests_total", 2);
reg.incCounter("http_requests_total", -5);
reg.setGauge("active_connections", 18);
reg.setGauge("active_connections", 12);
console.log(reg.exportar());

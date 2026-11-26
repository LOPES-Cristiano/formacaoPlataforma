# Formação DevOps & Infraestrutura

Trilha prática com **36 exercícios progressivos em 5 módulos** (Node.js + Bash): da anatomia de processos, portas e containers na máquina local até Twelve-Factor App, observabilidade, Docker multi-stage, CI/CD, Nginx, Kubernetes e engenharia de confiabilidade (SRE).

## 🗺️ Estrutura dos 5 Módulos (36 Exercícios)

### Módulo 1 — Processos, Portas, Logs & Containers (`ex01`–`ex06`)
- **`ex01`** — Anatomia de um Processo e Exit Codes (`0` Sucesso vs `1` Falha no Pipeline)
- **`ex02`** — `stdout` vs `stderr`: Separando Saída Padrão de Fluxo de Erros
- **`ex03`** — Pegadinha Clássica de Deploy (Caça-Bug): `127.0.0.1` vs `0.0.0.0` Dentro do Container
- **`ex04`** — Variáveis de Ambiente Básicas e Fallback Seguro para Desenvolvimento Local
- **`ex05`** — Pegadinha de Ambientes (Caça-Bug): Isolando `development`, `staging` e `production`
- **`ex06`** — Máquina Virtual vs Container: Simulando Imagem Imutável e Camadas Antes do Dockerfile

### Módulo 2 — Twelve-Factor App, Observabilidade & Docker (`ex07`–`ex14`)
- **`ex07`** — Twelve-Factor App: Checagem de Variáveis Obrigatórias (`.env`)
- **`ex08`** — Separação de Ambientes e Feature Flags
- **`ex09`** — Logs Estruturados em JSON: Campos Fixos e `requestId`
- **`ex10`** — Filtrando Logs JSON de Produção com `jq` (Bash)
- **`ex11`** — Anatomia de um Dockerfile (Validador Básico)
- **`ex12`** — Otimização de Cache de Camadas no Docker
- **`ex13`** — Multi-Stage Build: Detector de Estágios no Dockerfile
- **`ex14`** — Orquestração Local: Ordem de Inicialização (Docker Compose)

### Módulo 3 — CI/CD, Healthchecks, Reverse Proxy & Prontidão (`ex15`–`ex21`)
- **`ex15`** — Semantic Versioning (`MAJOR.MINOR.PATCH`)
- **`ex16`** — Simulador de Pipeline CI (Lint → Test → Build)
- **`ex17`** — Healthcheck Básico: Readiness Probe por Dependências (`/ready`)
- **`ex18`** — Script de Pre-Deploy Check em Bash
- **`ex19`** — Reverse Proxy: Simulador de Roteamento por Prefixo de URL
- **`ex20`** — Estratégia Blue-Green: Promoção Imutável e Rollback Automático
- **`ex21`** — Projeto Integrador: Auditor de Prontidão para Produção (PRR)

### Módulo 4 — Automação de Infra, Métricas & Resiliência (`ex22`–`ex29`)
- **`ex22`** — Multi-Stage Build: Gerador Parametrizado de Dockerfile (Builder + Runtime)
- **`ex23`** — Nginx Reverse Proxy: Gerador de Blocos `location` e Header `X-Real-IP`
- **`ex24`** — GitHub Actions Matrix Build
- **`ex25`** — Boot Fail-Fast: Validação de Formato de URL e Força de Secrets
- **`ex26`** — Logger JSON Configurável: Filtro por Severidade Mínima
- **`ex27`** — Métricas Prometheus (`Counter` e `Gauge`)
- **`ex28`** — Probes no Kubernetes: Diferenciando Liveness, Readiness e Shutdown
- **`ex29`** — Graceful Shutdown (`SIGTERM`)

### Módulo 5 — Deploy Avançado, Kubernetes & SRE (`ex30`–`ex36`)
- **`ex30`** — Rate Limiter de Infraestrutura (Token Bucket)
- **`ex31`** — Operação Blue-Green: Chaveador Bidirecional de Versões e Tráfego
- **`ex32`** — Canary Rollout por Percentual de Tráfego
- **`ex33`** — Manifest Kubernetes Deployment
- **`ex34`** — Kubernetes Service & Ingress
- **`ex35`** — Cálculo de SLO & Error Budget (SRE)
- **`ex36`** — Projeto Final DevOps: Incident Runbook Automatizado (SRE)

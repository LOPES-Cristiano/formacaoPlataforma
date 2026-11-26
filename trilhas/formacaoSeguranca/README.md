# Formação Segurança & AppSec (DevSecOps)

Trilha prática com **36 exercícios progressivos em 5 módulos** (Node.js + Bash): da Tríade CIA, allowlists, códigos `401`/`403` e classificação de dados sensíveis até LGPD, defesas OWASP Top 10, criptografia prática, JWT, RBAC, forense de logs, Supply Chain (SCA) e resposta a incidentes.

## 🗺️ Estrutura dos 5 Módulos (36 Exercícios)

### Módulo 1 — Tríade CIA, Entradas & Pilares de AppSec (`ex01`–`ex06`)
- **`ex01`** — Tríade CIA na Prática: Classificando Incidentes em Confidencialidade, Integridade e Disponibilidade
- **`ex02`** — Pegadinha #1 de AppSec (Caça-Bug): Por Que Blocklist Ingênua (`replace("<script>", "")`) Falha vs Allowlist
- **`ex03`** — Encoding (Base64) vs Hashing (SHA-256) vs Criptografia: Escolhendo a Ferramenta Certa
- **`ex04`** — Autenticação (`401 Unauthorized`) vs Autorização (`403 Forbidden`) e Menor Privilégio
- **`ex05`** — Pegadinha #2 de AppSec (Caça-Bug): Vazamento de Stack Trace e Enumeração de Usuários no Login
- **`ex06`** — Mapeando Dados Sensíveis: Diferenciando PII (LGPD) de Segredos de Infraestrutura

### Módulo 2 — Prevenção de Vazamentos, LGPD & Defesa OWASP (`ex07`–`ex15`)
- **`ex07`** — Secret Scanning: Caçando Chaves Vazadas no Repositório (Bash)
- **`ex08`** — LGPD na Prática: Mascaramento Individual de CPF e E-mail
- **`ex09`** — DTO Seguro: Evitando Exposição Excessiva de Dados na API
- **`ex10`** — Higiene de Repositório: Auditando `.gitignore` contra Vazamento de `.env` (Bash)
- **`ex11`** — Defesa contra SQL Injection: Validação de Entrada + Query Parametrizada
- **`ex12`** — Defesa contra XSS (Escapando Payloads HTML)
- **`ex13`** — Defesa contra Path Traversal (Bloqueando `../../etc/passwd`)
- **`ex14`** — Defesa contra Command Injection
- **`ex15`** — Defesa contra SSRF: Bloqueio de IPs Privados, Loopback e Cloud Metadata

### Módulo 3 — Criptografia Prática, Tokens, APIs & Blue Team (`ex16`–`ex26`)
- **`ex16`** — Prática com `node:crypto`: Decodificando Base64 e Gerando Hash SHA-256
- **`ex17`** — Derivação de Senhas com `scryptSync` e Comparação `timingSafeEqual`
- **`ex18`** — Integridade de Webhooks com Assinatura HMAC-SHA256
- **`ex19`** — Validando JWT com Segurança (Rejeitar `alg: none` e Expirado)
- **`ex20`** — Corrigindo IDOR (Broken Object Level Authorization)
- **`ex21`** — Rate Limiter HTTP por IP (Status `200 OK` vs `429 Too Many Requests`)
- **`ex22`** — Política de CORS: Verificador de Origem em Allowlist Exata
- **`ex23`** — Headers de Segurança HTTP e Cookies Protegidos
- **`ex24`** — Blue Team: Forense de `access.log` (Detectar IP de Brute-Force em Bash)
- **`ex25`** — Hardening Linux: Corrigindo Permissões Perigosas (`777 → 600/644` em Bash)
- **`ex26`** — Projeto Integrador: Auditor de Segurança de Dockerfile

### Módulo 4 — Controles Avançados de Aplicação, Identidade & Sessão (`ex27`–`ex32`)
- **`ex27`** — Motor de Prepared Statements: Simulando Execução Segura contra SQLi
- **`ex28`** — Proteção CSRF com Token em Tempo Constante
- **`ex29`** — Headers HTTP de CORS: Emitindo `Access-Control-Allow-Origin` e `Vary`
- **`ex30`** — Account Lockout Anti-Brute-Force: Contador de Falhas com Reset no Sucesso
- **`ex31`** — Fluxo Completo de Credenciais: Geração de Salt Único Aleatório + Scrypt
- **`ex32`** — Controle de Acesso Baseado em Papéis (RBAC)

### Módulo 5 — Hardening de Borda, Supply Chain & Resposta a Incidentes (`ex33`–`ex36`)
- **`ex33`** — Prevenção Avançada contra SSRF: Allowlist Estrita de Domínios HTTPS
- **`ex34`** — Content-Security-Policy (CSP) Headers
- **`ex35`** — Auditoria de Dependências & Supply Chain (SCA)
- **`ex36`** — Projeto Final DevSecOps: Resposta a Incidentes & Sanitizador de Logs (PII/Secrets)

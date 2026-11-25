import { createClient } from "@/lib/supabase/client";
import type { TrackSlug } from "./track-meta";

export type ProjectDifficulty = "Iniciante" | "Intermediário" | "Avançado";

export interface MissionProject {
  id: string;
  trackSlug: TrackSlug;
  title: string;
  subtitle: string;
  scenario: string;
  requirements: string[];
  deliverables: string[];
  estimatedHours: number;
  difficulty: ProjectDifficulty;
}

export interface ProjectSubmission {
  trackSlug: TrackSlug;
  missaoId: string;
  titulo: string;
  repoUrl: string;
  demoUrl?: string;
  resumo?: string;
  checkedRequirements: number[];
  submittedAt: string;
}

export const LOCAL_PROJECT_SUBMISSIONS_KEY = "formacao_project_submissions_v1";
const LOCAL_PROJECT_CHECKLIST_KEY = "formacao_project_checklist_v1";

export const MISSION_PROJECTS: Record<TrackSlug, MissionProject> = {
  java: {
    id: "capstone-java-gestao-pedidos",
    trackSlug: "java",
    title: "Sistema de Gestão de Pedidos & Estoque (CLI)",
    subtitle: "Aplicação Java 25 orientada a objetos com regras de negócio, coleções e relatórios",
    scenario:
      "A distribuidora local 'Mercado Ágil' ainda controla pedidos de clientes e baixas de estoque em planilhas manuais, o que gera vendas de itens esgotados e erros no fechamento do caixa. Você foi contratado para desenvolver um sistema Java de linha de comando robusto, modular e à prova de entradas inválidas para gerenciar produtos, clientes e pedidos.",
    requirements: [
      "Modelar entidades Produto, Cliente, ItemPedido e Pedido com encapsulamento e validações de estado (impedir estoque ou preço negativo).",
      "Implementar cadastro, listagem, busca por nome/categoria e atualização de estoque usando ArrayList e coleções Java.",
      "Aplicar regras de negócio no fechamento do pedido: cálculo automático de subtotal, desconto progressivo acima de R$ 200 e baixa imediata no estoque.",
      "Gerar relatório gerencial no terminal com faturamento total, ticket médio, produto mais vendido e alerta de itens com estoque crítico (< 5 unidades).",
      "Tratar entradas inválidas do usuário com mensagens claras e menu interativo contínuo até a opção de sair.",
    ],
    deliverables: [
      "Repositório GitHub público com código-fonte organizado em pacotes (model, service, app)",
      "README.md explicando como compilar/executar com Java 25 e prints do menu no terminal",
      "Massa de dados inicial (seed) carregada automaticamente para facilitar o teste",
    ],
    estimatedHours: 6,
    difficulty: "Intermediário",
  },
  js: {
    id: "capstone-js-financeiro-cli",
    trackSlug: "js",
    title: "Motor de Análise Financeira Pessoal em Node.js",
    subtitle: "Processamento de lançamentos, categorização automática e resumo mensal em JavaScript moderno",
    scenario:
      "A fintech 'ContaClara' precisa de um módulo backend em Node.js capaz de importar listas de transações financeiras (receitas e despesas), classificar gastos por categoria, detectar despesas fora do padrão e emitir um balanço consolidado por mês para alimentar o painel dos usuários.",
    requirements: [
      "Estruturar funções puras e modulares para cadastrar, filtrar por período/categoria e remover lançamentos financeiros.",
      "Calcular saldo líquido, total de entradas, total de saídas e percentual gasto por categoria usando map, filter e reduce.",
      "Implementar busca inteligente por descrição (case-insensitive) e ordenação por valor ou data.",
      "Criar detector de alertas financeiros (ex.: gasto único acima de 30% da renda mensal ou categoria estourando o orçamento).",
      "Exportar relatório formatado em moeda brasileira (BRL) e resumo JSON pronto para consumo por uma API.",
    ],
    deliverables: [
      "Repositório GitHub com projeto Node.js modularizado (ES Modules ou CommonJS consistente)",
      "Script de demonstração (`npm start`) executando um conjunto realista de 20+ transações",
      "README.md documentando a estrutura das funções e exemplos de entrada/saída",
    ],
    estimatedHours: 5,
    difficulty: "Intermediário",
  },
  "html-css": {
    id: "capstone-html-css-landing-saas",
    trackSlug: "html-css",
    title: "Landing Page Responsiva para Produto SaaS",
    subtitle: "Interface semântica, acessível e mobile-first com Flexbox, CSS Grid e Design Tokens",
    scenario:
      "A startup 'PulseFlow' vai lançar uma plataforma de produtividade para times remotos e precisa de uma landing page de alta conversão. O design deve carregar rápido, funcionar perfeitamente de smartphones (360px) até monitores widescreen, seguir semântica HTML5 rigorosa e usar Variáveis CSS para fácil manutenção da marca.",
    requirements: [
      "Construir estrutura 100% semântica com header fixo/sticky, hero section, grade de funcionalidades, tabela comparativa de planos, FAQ e footer.",
      "Definir paleta de cores, tipografia e espaçamentos centralizados em Variáveis CSS (`:root`).",
      "Usar Flexbox para alinhamento de navegação/botões e CSS Grid responsivo para cards de recursos e planos de preço.",
      "Garantir responsividade fluida com Media Queries (mobile, tablet e desktop) sem rolagem horizontal indesejada.",
      "Incluir formulário de captura de leads com labels acessíveis, estados `:hover`/`:focus-visible` claros e contraste adequado.",
    ],
    deliverables: [
      "Repositório GitHub com `index.html` e `styles.css` limpos e bem organizados",
      "Deploy público no GitHub Pages, Vercel ou Netlify (URL da Demo)",
      "README.md com capturas de tela em versão desktop e mobile",
    ],
    estimatedHours: 4,
    difficulty: "Iniciante",
  },
  web: {
    id: "capstone-web-kanban-app",
    trackSlug: "web",
    title: "Quadro Kanban & Gestor de Tarefas Interativo",
    subtitle: "Aplicação Web completa com DOM dinâmico, filtros, Dark Mode, localStorage e consumo de API",
    scenario:
      "Uma agência digital precisa de uma ferramenta leve que rode direto no navegador para organizar demandas de clientes entre 'A Fazer', 'Em Progresso' e 'Concluído', mantendo os dados salvos mesmo após recarregar a página e oferecendo uma experiência rápida com busca, prioridades e alternância de tema.",
    requirements: [
      "Implementar CRUD completo de tarefas (criar, editar, mover entre colunas e excluir) com manipulação dinâmica do DOM.",
      "Persistir tarefas e preferência de tema (Claro/Escuro) automaticamente no `localStorage`.",
      "Adicionar barra de busca em tempo real, filtro por prioridade e contadores dinâmicos por coluna.",
      "Construir modal acessível (com fechamento via tecla Escape e clique no overlay) e notificações toast para feedback das ações.",
      "Integrar pelo menos uma consulta assíncrona com `fetch` API (com estados de loading e tratamento de erro) para importar tarefas de exemplo ou frases de foco.",
    ],
    deliverables: [
      "Repositório GitHub com HTML, CSS e JavaScript organizados",
      "Aplicação publicada (GitHub Pages / Vercel / Netlify) pronta para teste no navegador",
      "README.md descrevendo as funcionalidades implementadas e decisões técnicas",
    ],
    estimatedHours: 8,
    difficulty: "Intermediário",
  },
  "linux-terminal": {
    id: "capstone-linux-audit-toolkit",
    trackSlug: "linux-terminal",
    title: "Toolkit CLI de Auditoria de Logs & Backup Automatizado",
    subtitle: "Conjunto de scripts Bash profissionais com pipes, grep/sed/awk, permissões e rotação de backups",
    scenario:
      "O time de operações de um e-commerce sofre com discos cheios e demora para identificar picos de erro 500 nos logs de acesso do servidor Linux. Sua missão é criar um toolkit em Shell Script que analisa arquivos de log em segundos, gera um relatório de incidentes e executa backup compactado com verificação de integridade.",
    requirements: [
      "Criar script `analisa-logs.sh` usando `grep`, `awk`, `sed`, `sort` e `uniq` para listar top IPs, contagem por status HTTP (2xx/4xx/5xx) e rotas com mais erros.",
      "Criar script `backup-seguro.sh` que compacta diretórios-alvo com timestamp, valida espaço/existência e gera checksum SHA-256.",
      "Implementar tratamento rigoroso de argumentos, códigos de saída (`exit 0`/`exit 1`), `set -euo pipefail` e modo `--help`.",
      "Configurar permissões corretas (`chmod`) e rotação automática mantendo apenas os últimos N backups.",
      "Incluir arquivo de log de exemplo (fixture) para que qualquer avaliador possa executar e validar o toolkit localmente.",
    ],
    deliverables: [
      "Repositório GitHub com scripts `.sh` executáveis e diretório `samples/` com logs de teste",
      "README.md com instruções passo a passo de uso e exemplos reais da saída no terminal",
      "Relatório de exemplo gerado automaticamente pelo script",
    ],
    estimatedHours: 5,
    difficulty: "Intermediário",
  },
  devops: {
    id: "capstone-devops-pipeline-container",
    trackSlug: "devops",
    title: "Serviço Containerizado com Compose, Healthcheck e CI/CD",
    subtitle: "Infraestrutura reproduzível com Dockerfile multi-stage, logs estruturados e pipeline GitHub Actions",
    scenario:
      "Uma equipe de desenvolvimento enfrenta o clássico 'na minha máquina funciona' a cada deploy em produção. Você precisa empacotar uma API Node.js com boas práticas de containerização, observabilidade básica (healthcheck e logs estruturados), variáveis de ambiente seguras e pipeline de CI automatizado.",
    requirements: [
      "Criar `Dockerfile` multi-stage enxuto rodando com usuário não-root e `.dockerignore` otimizado.",
      "Configurar `docker-compose.yml` orquestrando a aplicação + serviço auxiliar (ex.: Redis ou PostgreSQL) com rede isolada, volumes e `healthcheck`.",
      "Externalizar toda configuração via variáveis de ambiente (`.env.example` documentado, sem segredos commitados).",
      "Implementar endpoint `/health` verificando status da aplicação e logs estruturados em JSON com nível e timestamp.",
      "Criar workflow de CI (`.github/workflows/ci.yml`) executando lint, testes automatizados e build da imagem Docker a cada push/PR.",
    ],
    deliverables: [
      "Repositório GitHub com API, `Dockerfile`, `docker-compose.yml`, `.env.example` e workflow de CI",
      "README.md com diagrama simples da arquitetura e comando único (`docker compose up`) para subir o ambiente",
      "Badge ou evidência de execução bem-sucedida do workflow no GitHub Actions",
    ],
    estimatedHours: 6,
    difficulty: "Avançado",
  },
  seguranca: {
    id: "capstone-seguranca-appsec-hardening",
    trackSlug: "seguranca",
    title: "Auditoria AppSec & Hardening de API Vulnerável",
    subtitle: "Mitigação prática de OWASP Top 10, proteção de dados (LGPD), autenticação segura e relatório técnico",
    scenario:
      "Antes de ir para produção, o protótipo de uma API de cadastro de clientes passou por uma revisão preliminar que apontou riscos críticos: vazamento de dados sensíveis em logs, ausência de sanitização contra XSS/Injection, senhas armazenadas sem hash seguro e tokens JWT mal configurados. Sua missão é blindar o código e documentar cada correção.",
    requirements: [
      "Implementar mascaramento/anonimização de dados pessoais (CPF, e-mail, tokens) em logs e respostas de erro conforme LGPD.",
      "Neutralizar vetores OWASP: validação estrita de schema de entrada, sanitização contra XSS e prevenção de injeção de comandos/SQL.",
      "Aplicar hashing seguro de senhas com salt (scrypt/bcrypt/argon2) e geração/verificação robusta de JWT com expiração curta e segredo via ambiente.",
      "Adicionar cabeçalhos de segurança HTTP (CSP, X-Content-Type-Options, Strict-Transport-Security) e rate limiting básico.",
      "Produzir relatório de auditoria 'Antes vs. Depois' com testes automatizados comprovando que os payloads maliciosos foram bloqueados.",
    ],
    deliverables: [
      "Repositório GitHub com código corrigido e suíte de testes de segurança reproduzíveis",
      "Documento `SECURITY_AUDIT.md` detalhando cada vulnerabilidade encontrada, risco e mitigação aplicada",
      "README.md com instruções para rodar os testes de defesa localmente",
    ],
    estimatedHours: 7,
    difficulty: "Avançado",
  },
  mysql: {
    id: "capstone-mysql-ecommerce-modelagem",
    trackSlug: "mysql",
    title: "Banco de Dados E-Commerce & Relatórios Gerenciais (MySQL)",
    subtitle: "Modelagem relacional normalizada, índices compostos, views, triggers de estoque e stored procedures",
    scenario:
      "A loja virtual 'VarejoPlus' cresceu rapidamente, mas suas consultas de faturamento levam mais de 12 segundos e o estoque frequentemente fica inconsistente em promoções. Você foi contratado para projetar o schema relacional completo em MySQL 8, criar views analíticas, automatizar baixas de estoque com triggers e otimizar as queries críticas com EXPLAIN.",
    requirements: [
      "Modelar schema em 3ª Forma Normal com tabelas `clientes`, `categorias`, `produtos`, `pedidos`, `itens_pedido` e `pagamentos`, incluindo PKs, FKs, constraints CHECK e tipos DECIMAL para dinheiro.",
      "Escrever consultas gerenciais com JOINs, GROUP BY e HAVING para faturamento mensal, ticket médio, top 10 produtos mais vendidos e clientes sem compras nos últimos 90 dias.",
      "Criar Views (`vw_resumo_vendas`, `vw_estoque_critico`) e Stored Procedure `sp_fechar_pedido` rodando dentro de transação ACID (`START TRANSACTION` / `COMMIT` / `ROLLBACK`).",
      "Implementar Trigger `trg_baixa_estoque` após inserção em `itens_pedido` para atualizar estoque e registrar auditoria em tabela de log.",
      "Documentar análise `EXPLAIN` antes e depois da criação de índices compostos nas consultas mais pesadas.",
    ],
    deliverables: [
      "Repositório GitHub com scripts organizados (`01_schema.sql`, `02_seed.sql`, `03_views_triggers.sql`, `04_queries_relatorios.sql`)",
      "Diagrama ER (Mermaid ou imagem) documentando tabelas e cardinalidades no README.md",
      "Evidência comparativa de `EXPLAIN` mostrando redução de Full Table Scan para uso de índice",
    ],
    estimatedHours: 7,
    difficulty: "Intermediário",
  },
  postgresql: {
    id: "capstone-postgresql-saas-analytics",
    trackSlug: "postgresql",
    title: "Plataforma Multi-Tenant de Analytics & Eventos (PostgreSQL)",
    subtitle: "JSONB com índice GIN, CTEs recursivas, Window Functions, Full-Text Search e isolamento transacional",
    scenario:
      "A startup de SaaS 'MetricPulse' coleta eventos de uso de centenas de empresas clientes e precisa de um motor analítico direto no PostgreSQL capaz de calcular retenção por coorte, ranking de funcionalidades, busca textual instantânea em logs e consultas rápidas sobre metadados semi-estruturados em JSONB.",
    requirements: [
      "Modelar tabelas multi-tenant (`organizacoes`, `usuarios`, `assinaturas`, `eventos`) usando `UUID`, `TIMESTAMPTZ`, `NUMERIC` e coluna `payload JSONB` com índice GIN.",
      "Construir consultas analíticas com CTEs (`WITH`) e Window Functions (`ROW_NUMBER`, `RANK`, `LAG`, `SUM() OVER`) para receita recorrente mensal (MRR), crescimento mês a mês e ranking por plano.",
      "Implementar Full-Text Search em português (`to_tsvector('portuguese', ...)`, `to_tsquery`) com coluna gerada e índice GIN para buscar rapidamente em tickets/eventos.",
      "Criar Materialized View para o dashboard executivo com estratégia de atualização `REFRESH MATERIALIZED VIEW CONCURRENTLY`.",
      "Demonstrar controle de concorrência com `SELECT ... FOR UPDATE` ou `ON CONFLICT DO UPDATE` (upsert idempotente) e plano de execução via `EXPLAIN (ANALYZE, BUFFERS)`.",
    ],
    deliverables: [
      "Repositório GitHub com migrations SQL, script de seed volumoso (`generate_series`) e bateria de queries analíticas",
      "Arquivo `docker-compose.yml` subindo PostgreSQL 16 pronto para reproduzir o projeto com um comando",
      "README.md com prints dos resultados das Window Functions e análise de `EXPLAIN ANALYZE`",
    ],
    estimatedHours: 8,
    difficulty: "Avançado",
  },
  oracle: {
    id: "capstone-oracle-core-financeiro-plsql",
    trackSlug: "oracle",
    title: "Núcleo Financeiro & Auditoria Corporativa (Oracle SQL & PL/SQL)",
    subtitle: "Sequences, funções analíticas, Packages PL/SQL, cursores, tratamento de exceções e triggers de auditoria",
    scenario:
      "Uma cooperativa de crédito precisa modernizar seu módulo de contas e lançamentos em Oracle Database. Toda movimentação financeira exige rastreabilidade completa, validação estrita de saldo, cálculo de extratos acumulados com funções analíticas e rotinas encapsuladas em Packages PL/SQL com tratamento profissional de exceções.",
    requirements: [
      "Criar schema corporativo com `contas`, `clientes`, `lancamentos` e `auditoria_contas`, usando `NUMBER(14,2)`, `VARCHAR2`, `TIMESTAMP`, constraints nomeadas e `SEQUENCE` / `IDENTITY`.",
      "Desenvolver consultas com funções analíticas Oracle (`SUM() OVER`, `DENSE_RANK()`, `LAG()`, `NVL`/`COALESCE`, `FETCH FIRST N ROWS ONLY`) para gerar extrato com saldo acumulado linha a linha.",
      "Construir um Package PL/SQL (`PKG_CONTA_FINANCEIRA`) com specification e body contendo procedures para depósito, saque e transferência atômica com `SAVEPOINT` e `ROLLBACK`.",
      "Implementar exceções customizadas (`e_saldo_insuficiente`, `PRAGMA EXCEPTION_INIT`) e cursor parametrizado para fechamento mensal de tarifas/rendimentos.",
      "Criar Trigger de auditoria (`TRG_AUDITORIA_LANCAMENTO`) gravando usuário (`USER`), data (`SYSTIMESTAMP`), valor anterior e valor novo a cada alteração sensível.",
    ],
    deliverables: [
      "Repositório GitHub com scripts DDL, Package PL/SQL, Triggers, consultas analíticas e bloco anônimo de testes",
      "Documentação no README.md explicando a arquitetura do Package e os cenários de exceção validados",
      "Log de execução (`DBMS_OUTPUT`) comprovando transferências válidas, bloqueio de saldo insuficiente e trilha de auditoria",
    ],
    estimatedHours: 8,
    difficulty: "Avançado",
  },
  "system-design": {
    id: "capstone-system-design-url-shortener",
    trackSlug: "system-design",
    title: "Arquitetura & Protótipo de Encurtador de URL em Escala",
    subtitle: "Design completo (HLD + LLD) com Base62, Cache-Aside com TTL, Rate Limiter e fila assíncrona de analytics",
    scenario:
      "Uma plataforma de marketing digital precisa substituir um serviço terceiro de links curtos por uma arquitetura própria capaz de suportar 100.000 redirecionamentos por segundo, bloquear bots com Rate Limiting e contabilizar cliques sem travar o caminho crítico.",
    requirements: [
      "Documentar a estimativa de capacidade (contas de guardanapo: DAU, req/s médio, pico 3x, servidores e armazenamento anual).",
      "Implementar o codificador Base62 sem colisões, Cache-Aside em memória com TTL e Rate Limiter Token Bucket.",
      "Separar o caminho crítico de redirecionamento (`302`) da contagem assíncrona de cliques via fila/stream com tratamento de DLQ.",
      "Desenhar o diagrama de arquitetura completo (Load Balancer, APIs stateless, Redis, Banco Sharded e Analytics) explicando os trade-offs.",
    ],
    deliverables: [
      "Repositório GitHub com protótipo executável em Node.js ou Java + testes de carga básicos",
      "Documento `ARCHITECTURE.md` com diagramas Mermaid, contas de guardanapo e análise de pontos de falha",
      "README.md com instruções claras de execução local",
    ],
    estimatedHours: 6,
    difficulty: "Avançado",
  },
  introducao: {
    id: "capstone-introducao-mapa-sistema",
    trackSlug: "introducao",
    title: "Mapa de um Sistema Real + Algoritmo Documentado",
    subtitle: "Descrever Frontend, Backend, Banco de Dados e o algoritmo de negócio de um aplicativo do seu cotidiano — sem código",
    scenario:
      "Escolha um aplicativo que você usa toda semana (delivery, banco digital, transporte ou streaming) e documente como ele funciona por baixo dos panos usando os modelos mentais da Etapa 0.",
    requirements: [
      "Identificar claramente o que é Frontend, Backend e Banco de Dados no sistema escolhido.",
      "Explicar um fluxo completo Cliente → DNS → Servidor HTTP → Resposta JSON (incluindo um caso de erro 404 ou 403).",
      "Escrever em pseudocódigo (ou fluxograma) uma regra de negócio do sistema com Entrada, Processamento (com SE/SENÃO) e Saída.",
      "Documentar 3 casos de teste de mesa (abaixo, exatamente igual e acima do limite).",
    ],
    deliverables: [
      "Repositório ou documento Markdown no GitHub (`README.md`) com as 4 seções acima",
      "Diagrama simples em texto ou Mermaid do fluxo do sistema",
    ],
    estimatedHours: 2,
    difficulty: "Iniciante",
  },
  "git-github": {
    id: "capstone-git-github-workflow",
    trackSlug: "git-github",
    title: "Repositório Colaborativo com Branches, PR e Release",
    subtitle: "Fluxo completo de versionamento profissional com resolução de conflito e tags semânticas",
    scenario:
      "Simule o repositório de uma squad criando uma branch de feature, resolvendo um conflito de merge e publicando a release v1.0.0 com README e .gitignore.",
    requirements: [
      "Criar `.gitignore`, `README.md` e pelo menos 2 branches de feature integradas via Pull Request.",
      "Documentar no README como foi resolvido um conflito de merge real ou simulado.",
      "Publicar a tag semântica `v1.0.0`.",
    ],
    deliverables: ["Link do repositório GitHub com histórico de commits limpo e PRs fechados"],
    estimatedHours: 3,
    difficulty: "Iniciante",
  },
  "http-apis": {
    id: "capstone-http-apis-client",
    trackSlug: "http-apis",
    title: "Cliente Consumidor de API REST com Tratamento de Erros",
    subtitle: "Consumo de endpoints paginados com tratamento de status 200, 401, 403, 404 e 500",
    scenario:
      "Construa um cliente web ou CLI que consome uma API REST pública, aplica filtros por query string e exibe mensagens amigáveis para cada classe de erro HTTP.",
    requirements: [
      "Consumir pelo menos 2 endpoints com Path e Query Parameters.",
      "Tratar explicitamente erros de rede, 404 e 5xx.",
      "Documentar os contratos no README com exemplos de requisição e resposta JSON.",
    ],
    deliverables: ["Repositório GitHub com código-fonte e exemplos de chamadas REST"],
    estimatedHours: 4,
    difficulty: "Intermediário",
  },
  "spring-boot": {
    id: "capstone-spring-boot-api-comercial",
    trackSlug: "spring-boot",
    title: "API Comercial Completa (Java & Spring Boot)",
    subtitle: "Clientes, produtos, estoque transacional, pedidos, usuários, JWT e RBAC",
    scenario:
      "Desenvolva a API comercial especificada na Etapa 3 do roadmap: cadastro de produtos/estoque, criação de pedidos com baixa atômica de saldo, autenticação JWT e testes automatizados.",
    requirements: [
      "Endpoints REST com DTOs/Records e Bean Validation.",
      "Tratamento global de exceções (`@ControllerAdvice`) e baixa transacional de estoque sem saldo negativo.",
      "Autenticação JWT + controle de acesso RBAC (ADMIN vs USER).",
      "Testes unitários/integração cobrindo a regra de estoque e documentação OpenAPI.",
    ],
    deliverables: ["Repositório GitHub com Dockerfile, OpenAPI e suíte de testes passando"],
    estimatedHours: 12,
    difficulty: "Avançado",
  },
  "css-avancado": {
    id: "capstone-css-avancado-showcase",
    trackSlug: "css-avancado",
    title: "Design System & Vitrine Interativa 100% CSS Moderno",
    subtitle: "Cards 3D, shorthands multi-valor, Nesting nativo, :has(), @container e animações acessíveis",
    scenario:
      "Construa uma vitrine de componentes modernos (nível Linear/Vercel) usando apenas HTML e CSS avançado — sem frameworks CSS e sem JavaScript para estados visuais.",
    requirements: [
      "Usar CSS Nesting nativo (&), @layer e color-mix() para organizar tokens e temas.",
      "Implementar pelo menos 1 interação com :has(input:checked), 1 card 3D Flip e 1 componente adaptativo com @container.",
      "Aplicar sombras multi-camada, animação escalonada (--i) e proteção com prefers-reduced-motion.",
    ],
    deliverables: ["Repositório GitHub com HTML/CSS puro e link de preview (GitHub Pages ou Vercel)"],
    estimatedHours: 6,
    difficulty: "Intermediário",
  },
  "react-nextjs": {
    id: "capstone-react-nextjs-admin",
    trackSlug: "react-nextjs",
    title: "Interface Administrativa Full-Featured (React & Next.js)",
    subtitle: "Dashboard com autenticação, tabelas filtráveis, formulários validados e acessibilidade",
    scenario:
      "Construa uma interface administrativa em Next.js App Router consumindo uma API REST com foco em acessibilidade, performance e boa UX em desktop e mobile.",
    requirements: [
      "Autenticação e proteção de rotas no App Router.",
      "Tabela com busca, filtros, paginação e formulário com validação.",
      "Separação clara entre Server Components e Client Components.",
    ],
    deliverables: ["Repositório GitHub + URL de deploy (Vercel)"],
    estimatedHours: 12,
    difficulty: "Avançado",
  },
};

export function getProjectSubmissions(): Record<string, ProjectSubmission> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_PROJECT_SUBMISSIONS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, ProjectSubmission>) : {};
  } catch {
    return {};
  }
}

export function getProjectSubmission(trackSlug: TrackSlug): ProjectSubmission | null {
  const all = getProjectSubmissions();
  return all[trackSlug] ?? null;
}

export function getProjectChecklistDraft(trackSlug: TrackSlug): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_PROJECT_CHECKLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Record<string, number[]>;
    const list = parsed?.[trackSlug];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveProjectChecklistDraft(trackSlug: TrackSlug, checkedRequirements: number[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(LOCAL_PROJECT_CHECKLIST_KEY);
    const current: Record<string, number[]> = raw ? (JSON.parse(raw) as Record<string, number[]>) : {};
    current[trackSlug] = checkedRequirements;
    window.localStorage.setItem(LOCAL_PROJECT_CHECKLIST_KEY, JSON.stringify(current));
  } catch {
    // ignore storage errors
  }
}

export async function saveProjectSubmission(sub: ProjectSubmission): Promise<ProjectSubmission> {
  if (typeof window !== "undefined") {
    try {
      const current = getProjectSubmissions();
      current[sub.trackSlug] = sub;
      window.localStorage.setItem(LOCAL_PROJECT_SUBMISSIONS_KEY, JSON.stringify(current));
      saveProjectChecklistDraft(sub.trackSlug, sub.checkedRequirements);
    } catch {
      // ignore storage quota errors
    }
  }

  // Best-effort Supabase upsert when authenticated (silently ignores if table doesn't exist yet)
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        await supabase.from("projeto_entrega").upsert(
          {
            usuario_id: user.id,
            trilha_slug: sub.trackSlug,
            missao_id: sub.missaoId,
            titulo: sub.titulo,
            repo_url: sub.repoUrl,
            demo_url: sub.demoUrl || null,
            resumo: sub.resumo || null,
            requisitos_marcados: sub.checkedRequirements,
            entregue_em: sub.submittedAt,
          },
          { onConflict: "usuario_id,trilha_slug" }
        );
      }
    }
  } catch {
    // Silently ignore if Supabase is offline or table `projeto_entrega` does not exist yet
  }

  return sub;
}

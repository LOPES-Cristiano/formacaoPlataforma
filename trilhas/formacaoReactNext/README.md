# Formação Frontend Moderno: TypeScript, React & Next.js (`react-nextjs`)

Trilha prática e visual composta por **24 laboratórios interativos exclusivos (`ex01` a `ex24`)**, desenhada para construir domínio real de engenharia Frontend moderna — desde a equação fundamental `UI = f(state)`, contratos TypeScript e anatomia interna dos Hooks até a arquitetura **Next.js App Router** (Server vs Client Components, `layout.tsx` persistente, `URLSearchParams`, *Optimistic UI*) e **4 Projetos Práticos Corporativos**.

---

## 🗺️ Mapa Completo dos 24 Laboratórios

### Módulo 1 — Do DOM Imperativo à UI Declarativa & Props (`ex01`–`ex05`)
| Lab | Título | Foco Prático |
| :--- | :--- | :--- |
| `ex01` | Imperativo vs Declarativo (`UI = f(state)`) — Por Que o React Existe | Eliminação de *UI Drift* derivando toda a interface de uma única fonte de estado |
| `ex02` | Contratos de `Props` Tipadas e Validação Defensiva (Mentalidade TypeScript) | Interfaces tipadas, *union types*, *default props* e *type narrowing* na fronteira |
| `ex03` | Composição de Componentes Reutilizáveis (`Card`, `Badge` e `children`) | Design System modular com slots nomeados e `children` em vez de componentes monolíticos |
| `ex04` | Pegadinha #1 (Caça-Bug) — Renderização Condicional e o Bug do `0 && <Badge />` na Tela | Prevenção de vazamento de valores *falsy* numéricos (`0` e `NaN`) no JSX |
| `ex05` | Pegadinha #2 (Caça-Bug) — Renderizando Listas e Por Que `key={index}` Quebra Estado ao Reordenar | Identidade de reconciliação por `key` estável e métodos de ordenação imutáveis (`.toSorted`) |

### Módulo 2 — Estado Reativo, Imutabilidade & Formulários (`ex06`–`ex10`)
| Lab | Título | Foco Prático |
| :--- | :--- | :--- |
| `ex06` | Anatomia do `useState` — Estado Local e Ciclo de Re-renderização | Funcionamento interno dos *Hook Slots* na Fiber, *Lazy Init* e *Bailout* via `Object.is` |
| `ex07` | Pegadinha #3 (Caça-Bug) — Mutar Array com `.push()` Não Atualiza UI vs Spread Imutável | Comparação referencial `O(1)` do React vs transformações imutáveis (`spread`, `map`, `filter`) |
| `ex08` | Pegadinha #4 (Caça-Bug) — *Stale Closure* no `setCount(count + 1)` vs Atualizador Funcional (`prev => prev + 1`) | *State as a Snapshot*, fila de *batching* do React 18+ e closures assíncronas seguras |
| `ex09` | *Lifting State Up* e Estado Derivado (Evitando Estado Duplicado Desincronizado) | Elevação de estado mínimo ao ancestral comum e cálculo puro de métricas derivadas |
| `ex10` | Formulários Controlados, Estado `touched` e Validação Acessível (`aria-invalid`) | Validação pós-interação, vínculo dinâmico de `aria-describedby` e foco acessível |

### Módulo 3 — Ciclo de Efeitos, Dados Assíncronos & Custom Hooks (`ex11`–`ex15`)
| Lab | Título | Foco Prático |
| :--- | :--- | :--- |
| `ex11` | Sincronizando Efeitos (`useEffect`) e o Papel do Array de Dependências | Sincronização com sistemas externos (WebSocket) e comparação de `deps` elemento a elemento |
| `ex12` | Pegadinha #5 (Caça-Bug) — Vazamento de Timer e Falta de *Cleanup* (`clearInterval` / `AbortController`) | Prevenção de *Memory Leaks* ao desmontar e cancelamento de *Race Conditions* em rede |
| `ex13` | Busca Assíncrona Completa — Estados *Idle*, *Loading Skeleton*, *Error Retry* e *Empty* | Modelagem com *Discriminated Unions* (`AsyncState<T>`), *Shimmer Skeleton* e recuperação |
| `ex14` | Referências sem Re-render (`useRef`) e Memoização de Filtros Pesados (`useMemo`) | Foco imperativo sem re-render e cache declarativo em um dataset de 2.400 logs |
| `ex15` | Extraindo Lógica Reutilizável (`useDebounce` e `useLocalStorage`) | Criação de Custom Hooks resilientes para auto-save e amortecimento de buscas |

### Módulo 4 — Context API & Arquitetura Next.js App Router (`ex16`–`ex20`)
| Lab | Título | Foco Prático |
| :--- | :--- | :--- |
| `ex16` | Eliminando *Prop Drilling* com Padrão Context / Provider (Tema e Sessão) | `Provider` + Custom Hook com guarda defensiva sem re-renderizar layouts intermediários |
| `ex17` | Next.js App Router na Prática — `layout` Persistente, Rotas Aninhadas e `loading` | Convenções `layout.tsx`, `loading.tsx`, `page.tsx` e `not-found.tsx` com estado preservado |
| `ex18` | Pegadinha #6 (Caça-Bug) — Fronteira *Server vs Client Components* (`"use client"` e Vazamento de Secrets) | Proteção de secrets no servidor e minimização de DTO público na fronteira `"use client"` |
| `ex19` | URL como Fonte da Verdade (`searchParams` para Filtros e Paginação Compartilháveis) | Sincronização bidirecional de filtros, ordenação e paginação via `URLSearchParams` |
| `ex20` | *Optimistic UI* — Curtida/Ação Instantânea com Rollback Automático em Caso de Erro | Feedback em `0ms` estilo `useOptimistic` + snapshot seguro com `structuredClone` |

### Módulo 5 — Projetos Práticos & Dashboard Administrativo (`ex21`–`ex24`)
| Lab | Título | Foco Prático |
| :--- | :--- | :--- |
| `ex21` | Projeto 1 — Data Table Interativa (Ordenação por Coluna, Busca e Paginação) | Tabela SaaS B2B com `<button>` em `<th>`, `aria-sort`, `Intl.Collator` e paginação |
| `ex22` | Projeto 2 — Checkout Multi-Step com Validação por Etapa e Resumo Reativo | Wizard em 3 etapas com `aria-current="step"`, bloqueio por etapa e cupom `REACT20` |
| `ex23` | Projeto 3 — Quadro Kanban com Movimentação de Tarefas e Persistência Local | Agrupamento com `Object.groupBy`, movimentação acessível por teclado + Drag & Drop |
| `ex24` | Projeto Final — Dashboard Administrativo Completo (KPIs Derivados, Filtros e CRUD) | Command Center financeiro com 4 KPIs derivados em loop único, barra de meta e CRUD |

---

## 🛠️ Estrutura de Cada Exercício

Todos os 24 exercícios funcionam 100% offline dentro do `CodePlayground` da plataforma e seguem a estrutura:
- `README.md` — Objetivo, explicação aprofundada com código idiomático em **TypeScript / React / Next.js (`.tsx`)**, passo a passo acionável, dica de produção/entrevista e resultado esperado.
- `index.html` — Marcação HTML5 semântica e acessível desenhada sob medida para o domínio do exercício.
- `style.css` — Interface escura moderna, responsiva e com indicadores visuais de diagnóstico.
- `script.js` — Implementação moderna com contratos JSDoc/TypeScript e desafios `// TODO:` guiados.

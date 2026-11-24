export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export interface HttpApiRequest {
  method: HttpMethod;
  path: string;
  authHeader: string;
  body: string;
}

export interface HttpApiResponse {
  status: number;
  statusText: string;
  headers: Record<string, string | undefined>;
  body: string;
}

export interface HttpApiLessonConfig {
  slug: string;
  title: string;
  moduleTitle: string;
  summary: string;
  defaultRequest: HttpApiRequest;
  hint: string;
  goalDescription: string;
  simulate: (req: HttpApiRequest) => HttpApiResponse;
  validateSuccess: (req: HttpApiRequest, res: HttpApiResponse) => boolean;
}

const SAMPLE_PRODUCTS = [
  { id: 1, nome: "Mouse Sem Fio", categoria: "perifericos", preco: 120 },
  { id: 2, nome: "Teclado Mecânico", categoria: "perifericos", preco: 290 },
  { id: 3, nome: "Monitor 27\"", categoria: "monitores", preco: 1290 },
  { id: 4, nome: "Cadeira Ergonômica", categoria: "escritorio", preco: 980 },
];

export const HTTP_API_LESSONS: Record<string, HttpApiLessonConfig> = {
  ex01: {
    slug: "ex01",
    title: "Requisições GET e Arquitetura Cliente-Servidor",
    moduleTitle: "Módulo 1 — Fundamentos HTTP",
    summary: "Envie uma requisição `GET` para `/api/produtos` e inspecione o código `200 OK`, os headers e o payload JSON devolvido pelo servidor.",
    defaultRequest: { method: "GET", path: "/api/produtos", authHeader: "", body: "" },
    hint: "Mantenha o método GET e o caminho /api/produtos e clique em Enviar requisição.",
    goalDescription: "Obter resposta HTTP 200 listando os produtos em JSON.",
    simulate: (req) => {
      if (req.method === "GET" && req.path.trim() === "/api/produtos") {
        return {
          status: 200,
          statusText: "OK",
          headers: { "content-type": "application/json", "cache-control": "public, max-age=60" },
          body: JSON.stringify({ total: SAMPLE_PRODUCTS.length, itens: SAMPLE_PRODUCTS }, null, 2),
        };
      }
      return {
        status: 404,
        statusText: "Not Found",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ erro: "Rota não encontrada. Use GET /api/produtos." }, null, 2),
      };
    },
    validateSuccess: (_req, res) => res.status === 200,
  },
  ex02: {
    slug: "ex02",
    title: "Path Parameters e Tratamento de 404 Not Found",
    moduleTitle: "Módulo 1 — Fundamentos HTTP",
    summary: "Busque um recurso específico usando Path Parameter (`/api/produtos/2`). Teste também um ID inexistente para ver o `404`.",
    defaultRequest: { method: "GET", path: "/api/produtos/999", authHeader: "", body: "" },
    hint: "Altere o caminho de /api/produtos/999 para /api/produtos/2 (ou 1, 3, 4).",
    goalDescription: "Buscar um produto válido por Path Parameter recebendo HTTP 200.",
    simulate: (req) => {
      const m = req.path.trim().match(/^\/api\/produtos\/(\d+)$/);
      if (req.method === "GET" && m) {
        const id = Number(m[1]);
        const found = SAMPLE_PRODUCTS.find((p) => p.id === id);
        if (found) {
          return {
            status: 200,
            statusText: "OK",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(found, null, 2),
          };
        }
        return {
          status: 404,
          statusText: "Not Found",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ erro: "PRODUTO_NAO_ENCONTRADO", id }, null, 2),
        };
      }
      return {
        status: 400,
        statusText: "Bad Request",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ erro: "Use GET /api/produtos/{id}" }, null, 2),
      };
    },
    validateSuccess: (_req, res) => res.status === 200,
  },
  ex03: {
    slug: "ex03",
    title: "Query Parameters, Filtros e Paginação",
    moduleTitle: "Módulo 1 — Fundamentos HTTP",
    summary: "Use Query Parameters (`?categoria=perifericos&limit=2`) para filtrar e paginar grandes coleções sem sobrecarregar a rede.",
    defaultRequest: { method: "GET", path: "/api/produtos?categoria=perifericos&limit=1", authHeader: "", body: "" },
    hint: "Passe categoria=perifericos na query string (ex.: /api/produtos?categoria=perifericos&limit=2).",
    goalDescription: "Filtrar produtos com ?categoria=perifericos recebendo apenas itens dessa categoria.",
    simulate: (req) => {
      const [base, qs] = req.path.trim().split("?");
      if (req.method !== "GET" || base !== "/api/produtos") {
        return {
          status: 404,
          statusText: "Not Found",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ erro: "Use GET /api/produtos?categoria=..." }, null, 2),
        };
      }
      const params = new URLSearchParams(qs ?? "");
      const cat = params.get("categoria");
      const limit = Number(params.get("limit") || 10);
      const filtered = cat
        ? SAMPLE_PRODUCTS.filter((p) => p.categoria === cat)
        : SAMPLE_PRODUCTS;
      const sliced = filtered.slice(0, Math.max(1, limit));
      return {
        status: 200,
        statusText: "OK",
        headers: { "content-type": "application/json", "x-total-count": String(filtered.length) },
        body: JSON.stringify({ filtros: { categoria: cat, limit }, itens: sliced }, null, 2),
      };
    },
    validateSuccess: (req, res) => res.status === 200 && req.path.includes("categoria=perifericos"),
  },
  ex04: {
    slug: "ex04",
    title: "Criando Recursos com POST, JSON e Status 201 Created",
    moduleTitle: "Módulo 2 — REST na Prática",
    summary: "Envie um `POST /api/produtos` com corpo JSON contendo `nome` e `preco` válidos para criar um novo recurso e receber `201 Created`.",
    defaultRequest: {
      method: "POST",
      path: "/api/produtos",
      authHeader: "",
      body: JSON.stringify({ nome: "Webcam Full HD", preco: 259.9 }, null, 2),
    },
    hint: "Use método POST em /api/produtos com JSON contendo nome (string) e preco (> 0).",
    goalDescription: "Criar um novo produto recebendo HTTP 201 Created.",
    simulate: (req) => {
      if (req.method !== "POST" || req.path.trim() !== "/api/produtos") {
        return {
          status: 405,
          statusText: "Method Not Allowed",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ erro: "Use POST /api/produtos" }, null, 2),
        };
      }
      try {
        const parsed = JSON.parse(req.body || "{}") as { nome?: string; preco?: number };
        if (!parsed.nome || typeof parsed.preco !== "number" || parsed.preco <= 0) {
          return {
            status: 422,
            statusText: "Unprocessable Entity",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ erro: "Informe nome e preco numérico maior que zero." }, null, 2),
          };
        }
        return {
          status: 201,
          statusText: "Created",
          headers: { "content-type": "application/json", location: "/api/produtos/5" },
          body: JSON.stringify({ id: 5, ...parsed, criadoEm: "2026-11-24T19:00:00Z" }, null, 2),
        };
      } catch {
        return {
          status: 400,
          statusText: "Bad Request",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ erro: "JSON inválido no corpo da requisição." }, null, 2),
        };
      }
    },
    validateSuccess: (_req, res) => res.status === 201,
  },
  ex05: {
    slug: "ex05",
    title: "Atualização (PUT) e Remoção (DELETE) Idempotentes",
    moduleTitle: "Módulo 2 — REST na Prática",
    summary: "Remova um produto obsoleto enviando `DELETE /api/produtos/4` e observe a resposta semântica `204 No Content` (ou `200 OK`).",
    defaultRequest: { method: "DELETE", path: "/api/produtos/4", authHeader: "", body: "" },
    hint: "Selecione método DELETE e caminho /api/produtos/4 (ou 1, 2, 3).",
    goalDescription: "Executar DELETE em um produto válido recebendo HTTP 204 No Content.",
    simulate: (req) => {
      const m = req.path.trim().match(/^\/api\/produtos\/([1-4])$/);
      if (req.method === "DELETE" && m) {
        return {
          status: 204,
          statusText: "No Content",
          headers: { "x-deleted-id": m[1] },
          body: "// 204 No Content — recurso removido com sucesso sem corpo de resposta.",
        };
      }
      return {
        status: 404,
        statusText: "Not Found",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ erro: "Use DELETE /api/produtos/4" }, null, 2),
      };
    },
    validateSuccess: (_req, res) => res.status === 204,
  },
  ex06: {
    slug: "ex06",
    title: "Autenticação com JWT (Header Authorization Bearer)",
    moduleTitle: "Módulo 3 — Segurança & Produção",
    summary: "Rotas protegidas recusam pedidos anônimos com `401 Unauthorized`. Adicione `Bearer token-valido-123` no header `Authorization` para acessar `/api/me`.",
    defaultRequest: { method: "GET", path: "/api/me", authHeader: "", body: "" },
    hint: "Preencha o campo Authorization com: Bearer token-valido-123",
    goalDescription: "Autenticar em GET /api/me com Bearer Token recebendo HTTP 200.",
    simulate: (req) => {
      if (req.path.trim() !== "/api/me") {
        return {
          status: 404,
          statusText: "Not Found",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ erro: "Use GET /api/me" }, null, 2),
        };
      }
      if (!req.authHeader.trim().startsWith("Bearer ") || req.authHeader.trim().length < 12) {
        return {
          status: 401,
          statusText: "Unauthorized",
          headers: { "content-type": "application/json", "www-authenticate": 'Bearer realm="api"' },
          body: JSON.stringify({ erro: "TOKEN_AUSENTE", mensagem: "Envie Authorization: Bearer <jwt>" }, null, 2),
        };
      }
      return {
        status: 200,
        statusText: "OK",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: "usr_42", nome: "Dev Formação", role: "ALUNO" }, null, 2),
      };
    },
    validateSuccess: (_req, res) => res.status === 200,
  },
  ex07: {
    slug: "ex07",
    title: "Autorização (401 vs. 403) e Headers CORS",
    moduleTitle: "Módulo 3 — Segurança & Produção",
    summary: "Entenda na prática a diferença entre `401` (não autenticado) e `403` (autenticado, mas sem permissão ADMIN), além dos headers de `CORS`.",
    defaultRequest: { method: "GET", path: "/api/admin/metricas", authHeader: "Bearer role-aluno", body: "" },
    hint: "Primeiro envie com 'Bearer role-aluno' para ver o 403 Forbidden. Depois altere para 'Bearer role-admin' para receber 200 OK!",
    goalDescription: "Acessar /api/admin/metricas com token de administrador (Bearer role-admin) recebendo HTTP 200 + headers CORS.",
    simulate: (req) => {
      if (!req.authHeader.trim().startsWith("Bearer ")) {
        return {
          status: 401,
          statusText: "Unauthorized",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ erro: "NAO_AUTENTICADO" }, null, 2),
        };
      }
      if (!req.authHeader.toLowerCase().includes("admin")) {
        return {
          status: 403,
          statusText: "Forbidden",
          headers: {
            "content-type": "application/json",
            "access-control-allow-origin": "https://formacaodev.com.br",
          },
          body: JSON.stringify({ erro: "SEM_PERMISSAO", mensagem: "Requer perfil ADMIN." }, null, 2),
        };
      }
      return {
        status: 200,
        statusText: "OK",
        headers: {
          "content-type": "application/json",
          "access-control-allow-origin": "https://formacaodev.com.br",
          "access-control-allow-methods": "GET, POST, PUT, DELETE",
        },
        body: JSON.stringify({ usuariosAtivos: 1280, taxaSucesso: "99.94%" }, null, 2),
      };
    },
    validateSuccess: (_req, res) => res.status === 200,
  },
  ex08: {
    slug: "ex08",
    title: "Projeto Final: Documentação OpenAPI & Consumo de API",
    moduleTitle: "Módulo 3 — Segurança & Produção",
    summary: "Consulte o contrato OpenAPI em `GET /api/openapi.json` para descobrir o contrato da API e validar o consumo padronizado.",
    defaultRequest: { method: "GET", path: "/api/openapi.json", authHeader: "", body: "" },
    hint: "Envie GET /api/openapi.json para inspecionar a especificação OpenAPI 3.1 da API.",
    goalDescription: "Carregar e inspecionar o contrato OpenAPI em GET /api/openapi.json.",
    simulate: (req) => {
      if (req.method === "GET" && req.path.trim() === "/api/openapi.json") {
        return {
          status: 200,
          statusText: "OK",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(
            {
              openapi: "3.1.0",
              info: { title: "Loja Formação API", version: "1.0.0" },
              paths: {
                "/api/produtos": { get: { summary: "Lista produtos" }, post: { summary: "Cria produto" } },
                "/api/me": { get: { summary: "Perfil autenticado", security: [{ bearerAuth: [] }] } },
              },
            },
            null,
            2
          ),
        };
      }
      return {
        status: 404,
        statusText: "Not Found",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ erro: "Use GET /api/openapi.json" }, null, 2),
      };
    },
    validateSuccess: (_req, res) => res.status === 200,
  },
};

export function getHttpApiLesson(exSlug: string): HttpApiLessonConfig | null {
  return HTTP_API_LESSONS[exSlug] ?? null;
}

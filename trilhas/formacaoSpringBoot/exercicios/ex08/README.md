# Exercício 08 — Semântica REST e Status HTTP Corretos (`200`, `201`, `204`, `400`, `404`, `409`, `422`)

## 🎯 Objetivo
Implementar respostas REST semânticas com códigos de status HTTP precisos e cabeçalho `Location` na criação, como faz o `ResponseEntity<T>` do Spring Boot.

## 📖 Conceito (Aprenda antes de codar)
APIs REST amadoras devolvem `200 OK` para tudo — inclusive com `{"sucesso": false, "erro": "Nao encontrado"}` no corpo! Isso quebra caches HTTP, gateways (Kong/Apigee), ferramentas de monitoramento (Datadog/Prometheus) e clientes frontend.

No **Spring Boot**, usamos `ResponseEntity<T>` para comunicar exatamente o resultado da operação no protocolo HTTP:

| Status HTTP | Significado Semântico | Exemplo com `ResponseEntity` no Spring Boot |
| :--- | :--- | :--- |
| **200 OK** | Leitura ou atualização bem-sucedida com corpo | `ResponseEntity.ok(dto)` |
| **201 Created** | Novo recurso criado + header `Location` | `ResponseEntity.created(uri).body(dto)` |
| **204 No Content** | Exclusão concluída sem corpo de resposta | `ResponseEntity.noContent().build()` |
| **400 Bad Request** | Entrada malformada ou parâmetro obrigatório ausente | `ResponseEntity.badRequest().build()` |
| **404 Not Found** | Recurso com aquele identificador não existe | `ResponseEntity.notFound().build()` |
| **409 Conflict** | Conflito de estado atual (ex.: SKU/CPF já cadastrado) | `ResponseEntity.status(409).body(...)` |
| **422 Unprocessable** | Sintaxe válida, mas viola regra de domínio (preço <= 0) | `ResponseEntity.unprocessableEntity().body(...)` |

## 📝 O que fazer
1. Em `postProduto(String sku, String nome, double preco)`: se `sku` ou `nome` for nulo/`isBlank()`, retorne status `400` (`"Dados obrigatorios ausentes"`); se `preco <= 0`, retorne status `422` (`"Preco deve ser positivo"`); se o `sku` já existir no mapa `catalogo`, retorne status `409` (`"SKU ja cadastrado: " + sku`); caso contrário, salve o `ProdutoDto` e retorne status `201` com `location = "/api/produtos/" + sku` e mensagem `"Criado: " + sku`.
2. Em `getProduto(String sku)`: se existir no `catalogo`, retorne status `200` com `"Encontrado: " + p.nome()`; se não existir, retorne status `404` com `"Recurso nao encontrado: " + sku` (ambos com `location = null`).
3. Em `deleteProduto(String sku)`: se existir, remova do `catalogo` e retorne status `204` com `body = null` e `location = null`; se não existir, retorne status `404` com `"Recurso nao encontrado: " + sku`.

## 💡 Dica
Saiba diferenciar `400`, `409` e `422` em entrevistas técnicas: `400` é falha estrutural/formato na requisição, `422` é valor semanticamente inválido para o negócio, e `409` é colisão com dados que já existem no servidor. **Erro clássico de produção em Spring Boot:** retornar `200 OK` em um `@PostMapping` de criação sem o header `Location`, ou devolver corpo JSON em respostas `204 No Content`.

## ✅ Resultado esperado
```text
POST valido    -> status=201 | location=/api/produtos/SKU-01 | body=Criado: SKU-01
GET existente  -> status=200 | location=null | body=Encontrado: Cadeira Ergonomica
POST sem nome  -> status=400 | location=null | body=Dados obrigatorios ausentes
POST preco<=0  -> status=422 | location=null | body=Preco deve ser positivo
POST duplicado -> status=409 | location=null | body=SKU ja cadastrado: SKU-01
DELETE 1a vez  -> status=204 | location=null | body=null
DELETE 2a vez  -> status=404 | location=null | body=Recurso nao encontrado: SKU-01
```

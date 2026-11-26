# Exercício 10 — Tratamento Global de Exceções (Estilo `@ControllerAdvice` e `ProblemDetail` RFC 7807)

## 🎯 Objetivo
Centralizar o tratamento de falhas em um componente global estilo `@RestControllerAdvice`, padronizando respostas com `ProblemDetail` (RFC 7807) sem vazar detalhes internos em erros `500`.

## 📖 Conceito (Aprenda antes de codar)
Espalhar blocos `try / catch` em 50 métodos de `@RestController` gera código duplicado e respostas de erro inconsistentes (cada dev inventa um JSON de erro diferente). Desde o **Spring Boot 3**, o framework suporta nativamente a **RFC 7807 / RFC 9457 (`ProblemDetail`)** combinada com `@RestControllerAdvice`:

```java
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ProdutoNaoEncontradoException.class)
    public ProblemDetail handleNotFound(ProdutoNaoEncontradoException ex, HttpServletRequest req) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        pd.setTitle("Recurso nao encontrado");
        pd.setInstance(URI.create(req.getRequestURI()));
        return pd;
    }

    @ExceptionHandler(Exception.class)
    public ProblemDetail handleUnexpected(Exception ex) {
        // SEGURANCA: loga a stack trace no servidor, mas NUNCA devolve ex.getMessage() cru para o cliente!
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(
            HttpStatus.INTERNAL_SERVER_ERROR, "Erro inesperado ao processar a requisicao."
        );
        pd.setTitle("Erro interno do servidor");
        return pd;
    }
}
```

Padronizar `status`, `title`, `detail` e `instance` facilita a vida de todos os consumidores da API e protege segredos de infraestrutura (queries SQL, IPs de banco e credenciais).

## 📝 O que fazer
1. Em `GlobalExceptionAdvice.tratarExcecao(Exception ex, String path)`, use `if / else if` ou *Pattern Matching for switch* do Java 21/25 (`switch (ex)`) para traduzir a exceção em `ProblemDetail`.
2. Mapeie `ProdutoNaoEncontradoException` para `status = 404`, `title = "Recurso nao encontrado"`, `detail = ex.getMessage()`, `instance = path`.
3. Mapeie `EstoqueInsuficienteException` para `status = 422`, `title = "Regra de negocio violada"`, `detail = ex.getMessage()`, `instance = path`; e `IllegalArgumentException` para `status = 400`, `title = "Requisicao invalida"`, `detail = ex.getMessage()`, `instance = path`.
4. Para qualquer outra `Exception` inesperada, retorne `status = 500`, `title = "Erro interno do servidor"`, `detail = "Erro inesperado ao processar a requisicao."` e `instance = path` — **jamais** repasse `ex.getMessage()` em erros 500!

## 💡 Dica
Com Java 21/25, o `switch (ex)` com *pattern matching* (`case ProdutoNaoEncontradoException e -> ...`) deixa o `ExceptionHandler` super limpo e legível! **Erro clássico de produção em Spring Boot:** fazer `ProblemDetail.forStatusAndDetail(INTERNAL_SERVER_ERROR, ex.getMessage())` no handler genérico — quando o banco cai, o cliente recebe na tela o nome da tabela SQL, IP interno do RDS ou parâmetros da conexão JDBC.

## ✅ Resultado esperado
```text
404 | Recurso nao encontrado | Produto #999 inexistente | path=/api/produtos/999
422 | Regra de negocio violada | Estoque disponivel (2) menor que solicitado (5) | path=/api/pedidos
400 | Requisicao invalida | Quantidade deve ser maior que zero | path=/api/pedidos
500 | Erro interno do servidor | Erro inesperado ao processar a requisicao. | path=/api/pagamentos
Segredo interno protegido no erro 500: true
```

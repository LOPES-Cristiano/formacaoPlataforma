# Exercício 06 — Pegadinha de Segurança — Expor `Entity` Direto vs Criar `RequestDTO` e `ResponseDTO` (`record`)

## 🎯 Objetivo
Blindar a API contra *Mass Assignment* e vazamento de dados sensíveis substituindo a exposição direta da `Entity` por contratos `RequestDTO` e `ResponseDTO` com `record`.

## 📖 Conceito (Aprenda antes de codar)
Receber ou devolver uma classe `@Entity` do JPA diretamente em um `@RestController` cria **duas falhas graves do OWASP API Security Top 10**:

1. **Mass Assignment (Atribuição em Massa):** Se o endpoint `@PostMapping("/usuarios")` recebe `@RequestBody UsuarioEntity`, o Jackson preenche qualquer campo enviado no JSON — um atacante envia `{"nome":" invasor ", "role":"ADMIN", "saldoBonus":99999}` e ganha privilégio administrativo!
2. **Excessive Data Exposure (Vazamento de Dados):** Ao retornar `UsuarioEntity` no `@GetMapping`, o JSON serializa todos os getters da entidade, vazando `senhaHash`, `cpf` ou flags internas de auditoria.

```java
// Padrao seguro em Spring Boot 3+ com Java Records:
public record CriarUsuarioRequest(String nome, String email, String senhaPura) {} // Sem campo 'role'!
public record UsuarioResponse(Long id, String nome, String email) {}             // Sem 'senhaHash'!

@PostMapping("/usuarios")
public ResponseEntity<UsuarioResponse> cadastrar(@RequestBody @Valid CriarUsuarioRequest req) {
    return ResponseEntity.status(201).body(usuarioService.cadastrarCliente(req));
}
```

Os `record`s do Java são imutáveis, concisos e representam contratos explícitos de entrada e saída da sua API.

## 📝 O que fazer
1. Complete o `record UsuarioResponse(Long id, String nome, String email)` garantindo que ele contenha **apenas** dados públicos (nunca `senhaHash` nem `role`).
2. Em `UsuarioService.registrarPublico(CriarUsuarioRequest req)`, crie a `UsuarioEntity` incrementando `sequenciaId`, aplicando `trim()` em `nome`, `trim().toLowerCase()` em `email`, gerando `"HASH_" + req.senhaPura()` e fixando a role interna sempre como `"CLIENTE"`.
3. Retorne um `UsuarioResponse` mapeado a partir da entidade salva (sem expor a `UsuarioEntity` para quem chamou o método).

## 💡 Dica
Mesmo que no futuro sua tabela `usuarios` ganhe 15 novas colunas internas no banco de dados, seu `UsuarioResponse` continuará retornando exatamente os 3 campos combinados com o frontend. **Erro clássico de produção em Spring Boot:** tentar 'consertar' exposição de entidade espalhando `@JsonIgnore` na `@Entity` — além de poluir o modelo de banco com regras de tela, no dia em que alguém adiciona uma coluna sensível nova e esquece o `@JsonIgnore`, o dado vaza imediatamente em produção.

## ✅ Resultado esperado
```text
DTO Publico: UsuarioResponse[id=1, nome=Marina Silva, email=marina@email.com]
Role interna protegida no banco: CLIENTE
Vazou senhaHash na resposta? false
```

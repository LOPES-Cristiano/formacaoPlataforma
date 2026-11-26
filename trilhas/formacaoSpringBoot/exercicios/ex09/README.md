# Exercício 09 — Motor de Validação de Entrada (Estilo Bean Validation `@NotBlank`, `@Email`, `@Positive`)

## 🎯 Objetivo
Construir um motor de validação acumulativa que inspeciona todos os campos do DTO de uma vez e retorna uma lista estruturada de erros por campo.

## 📖 Conceito (Aprenda antes de codar)
Imagine preencher um formulário de cadastro com 8 campos, enviar para a API e receber erro apenas no campo 1; você corrige, envia de novo e descobre erro no campo 2! É por isso que validações de entrada **não devem parar no primeiro `if`** lançando exceção imediata.

No **Spring Boot**, adicionamos `spring-boot-starter-validation` (Jakarta Bean Validation) e anotamos o DTO e o Controller:

```java
public record CadastroFornecedorRequest(
    @NotBlank(message = "Razao social nao pode estar em branco")
    String razaoSocial,
    @NotBlank @Email(message = "Formato de e-mail invalido")
    String emailContato,
    @NotNull @Positive(message = "Capital social deve ser positivo")
    BigDecimal capitalSocial
) {}

@PostMapping("/fornecedores")
public ResponseEntity<?> criar(@RequestBody @Valid CadastroFornecedorRequest req) { ... }
```

Quando `@Valid` detecta falhas, o Spring Boot agrupa **todas** as violações em uma `MethodArgumentNotValidException` contendo uma lista de `FieldError(field, defaultMessage)`, permitindo que o frontend destaque todos os campos inválidos em vermelho de uma só vez!

## 📝 O que fazer
1. Em `ValidadorEntrada.validar(CadastroFornecedorRequest req)`, crie uma `List<ErroCampo> erros = new ArrayList<>()` e acumule **todas** as falhas sem dar `return` antecipado.
2. Valide `razaoSocial` (estilo `@NotBlank`): se for `null` ou `isBlank()`, adicione `new ErroCampo("razaoSocial", "Razao social nao pode estar em branco")`.
3. Valide `emailContato` (estilo `@Email`): se for `null`, `isBlank()`, contiver espaço, não tiver exatamente um `'@'` com texto antes (`posArroba > 0`) ou não tiver `'.'` depois do `'@'` (`email.indexOf('.', posArroba) > posArroba + 1` e sem terminar em `'.'`), adicione `new ErroCampo("emailContato", "Formato de e-mail invalido")`.
4. Valide `capitalSocial` (estilo `@Positive`): se for `null` ou `compareTo(BigDecimal.ZERO) <= 0`, adicione `new ErroCampo("capitalSocial", "Capital social deve ser positivo")`.

## 💡 Dica
Acumular uma lista vazia (`List.of()`) significa DTO 100% válido (`erros.isEmpty()`). **Erro clássico de produção em Spring Boot:** colocar `@NotBlank` e `@Email` nos campos do `record` DTO, mas esquecer de colocar `@Valid` antes do `@RequestBody` na assinatura do método do `@RestController` — sem o `@Valid`, o Spring simplesmente ignora todas as anotações do DTO!

## ✅ Resultado esperado
```text
Teste 1 (tudo invalido) -> 400 BAD REQUEST: [razaoSocial: Razao social nao pode estar em branco, emailContato: Formato de e-mail invalido, capitalSocial: Capital social deve ser positivo]
Teste 2 (email invalido) -> 400 BAD REQUEST: [emailContato: Formato de e-mail invalido]
Teste 3 (tudo valido) -> 201 CREATED: Fornecedor Alfa Tech homologado
```

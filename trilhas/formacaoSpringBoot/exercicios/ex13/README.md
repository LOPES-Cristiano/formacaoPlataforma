# Exercício 13 — Exceções de Negócio Semânticas (`RecursoNaoEncontradoException` e `ConflitoDeRegraException`)

## 🎯 Objetivo
Modelar exceções de domínio expressivas estendendo `RuntimeException` e combiná-las com `Optional.orElseThrow` na camada de serviço.

## 📖 Conceito (Aprenda antes de codar)
Se todo erro do seu `@Service` lançar `RuntimeException("erro")` ou `IllegalArgumentException`, o `@RestControllerAdvice` não conseguirá distinguir se deve devolver `404 Not Found`, `409 Conflict` ou `500 Internal Server Error`!

Em arquiteturas limpas com **Spring Boot**, criamos exceções de negócio semânticas herdando de `RuntimeException` (*unchecked*):

```java
public class RecursoNaoEncontradoException extends RuntimeException {
    public RecursoNaoEncontradoException(String message) { super(message); }
}

@Service
public class AssinaturaService {
    public Assinatura buscarAtiva(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new RecursoNaoEncontradoException("Assinatura #" + id + " nao encontrada"));
    }
}
```

Por que estender `RuntimeException` em vez de `Exception` (*checked*)?
1. Não polui assinaturas de interfaces e lambdas com `throws ...`.
2. **Crucial no Spring Boot:** por padrão, o `@Transactional` faz *rollback* automático apenas para `RuntimeException` e `Error`!

## 📝 O que fazer
1. Em `AssinaturaService.buscarObrigatoria(Long id)`, busque no mapa via `Optional.ofNullable(banco.get(id))` e encadeie `.orElseThrow(() -> new RecursoNaoEncontradoException("Assinatura #" + id + " nao encontrada"))`.
2. Em `AssinaturaService.cancelar(Long id)`, obtenha a assinatura com `buscarObrigatoria(id)`. Se `"CANCELADA".equals(atual.status())`, lance `new ConflitoDeRegraException("Assinatura #" + id + " ja esta cancelada")`. Caso contrário, salve `new Assinatura(id, atual.plano(), "CANCELADA")` no mapa e retorne `"Assinatura #" + id + " cancelada com sucesso"`.
3. Em `AssinaturaService.mudarPlano(Long id, String novoPlano)`, obtenha com `buscarObrigatoria(id)`. Se `"CANCELADA".equals(atual.status())`, lance `new ConflitoDeRegraException("Nao e permitido alterar plano de assinatura cancelada")`. Caso contrário, salve o novo plano mantendo status `"ATIVA"` e retorne `"Plano da assinatura #" + id + " alterado para " + novoPlano`.

## 💡 Dica
O idioma `.findById(id).orElseThrow(() -> new RecursoNaoEncontradoException(...))` aparece em praticamente todo `@Service` Spring Boot profissional — domine-o de olhos fechados! **Erro clássico de produção em Spring Boot:** criar exceções de negócio herdando de `Exception` (checked) e descobrir tarde demais que o `@Transactional` fez *commit* parcial no banco mesmo quando a exceção foi lançada.

## ✅ Resultado esperado
```text
Sucesso 1: Plano da assinatura #10 alterado para ENTERPRISE
Sucesso 2: Assinatura #10 cancelada com sucesso
Conflito 1 (409): Assinatura #10 ja esta cancelada
Conflito 2 (409): Nao e permitido alterar plano de assinatura cancelada
Nao encontrado (404): Assinatura #99 nao encontrada
```

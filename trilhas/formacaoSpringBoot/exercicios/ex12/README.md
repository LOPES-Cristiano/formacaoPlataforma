# Exercício 12 — Repositório em Memória Estilo Spring Data JPA (`save`, `findById` com `Optional`, `existsBy`)

## 🎯 Objetivo
Implementar a semântica fundamental do `JpaRepository` do Spring Data JPA: *upsert* em `save` (insert vs update pelo ID), busca segura com `Optional<T>` e *query method* `existsByCodigo`.

## 📖 Conceito (Aprenda antes de codar)
No **Spring Boot** com **Spring Data JPA**, basta declarar uma interface estendendo `JpaRepository<Cupom, Long>` para ganhar dezenas de operações prontas em tempo de execução:

```java
public interface CupomRepository extends JpaRepository<Cupom, Long> {
    boolean existsByCodigoIgnoreCase(String codigo); // Derived Query gerada pelo Spring!
}
```

Mas como `JpaRepository` realmente funciona por baixo dos panos?
1. **`save(entity)` faz Insert OU Update (*Upsert*):** Se `entity.id() == null`, o repositório gera um novo ID (`INSERT`). Se `entity.id() != null`, ele atualiza o registro correspondente àquele ID (`UPDATE` / `merge`).
2. **`findById(id)` retorna `Optional<T>`:** Em vez de retornar `null` (a "invenção de um bilhão de dólares" causadora de `NullPointerException`), o `Optional` obriga o `Service` a tratar explicitamente a ausência com `.orElseThrow(...)` ou `.orElse(...)`.
3. **`existsBy...`:** Verifica existência de forma leve (`SELECT 1 ... LIMIT 1`) sem precisar carregar a entidade inteira na memória.

## 📝 O que fazer
1. Em `CupomRepository.save(Cupom cupom)`: se `cupom.id() == null`, gere `long novoId = ++sequenciaId` e crie `new Cupom(novoId, cupom.codigo(), cupom.percentual())`; se `cupom.id() != null`, mantenha o mesmo ID. Salve no `Map<Long, Cupom> banco` e retorne a instância persistida.
2. Em `CupomRepository.findById(Long id)`, retorne `Optional.ofNullable(banco.get(id))`.
3. Em `CupomRepository.existsByCodigoIgnoreCase(String codigo)`, percorra `banco.values()` e retorne `true` se algum cupom tiver `c.codigo().equalsIgnoreCase(codigo)` (retorne `false` se `codigo == null` ou nenhum bater).

## 💡 Dica
Implementar um repositório em memória idêntico ao contrato do Spring Data também é a melhor técnica para criar *Fake Repositories* ultrarrápidos em testes unitários! **Erro clássico de produção em Spring Boot:** chamar `repo.findById(id).get()` direto sem verificar se está presente — isso troca o `NullPointerException` por `NoSuchElementException` sem mensagem amigável; use sempre `.orElseThrow(...)`!

## ✅ Resultado esperado
```text
Salvo #1: Cupom[id=1, codigo=BEMVINDO10, percentual=10]
Atualizado #1: Cupom[id=1, codigo=BEMVINDO10, percentual=15]
Total de registros apos update: 2
Busca ID 2: BLACK25
Busca ID 99: NAO_ENCONTRADO
Existe 'bemvindo10'? true | Existe 'NATAL50'? false
```

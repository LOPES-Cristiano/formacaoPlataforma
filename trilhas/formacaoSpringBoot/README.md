# Trilha Backend Java & Spring Boot (`spring-boot`)

Bem-vindo(a) à trilha prática de **Backend Java & Spring Boot**! Ao longo de **24 exercícios progressivos (`ex01` a `ex24`)**, você vai dominar a engenharia por trás de APIs REST corporativas modernas — entendendo **tanto** como usar as anotações reais do Spring Boot 3+ (`@Service`, `@RestController`, `@Valid`, `@RestControllerAdvice`, `ProblemDetail`, `@Transactional`, `@Version`, `PasswordEncoder`, `SecurityFilterChain`, `Page<T>`, `Specification<T>`, Actuator) **quanto** como cada mecanismo funciona por baixo dos panos em **Java 25 puro**.

## 🚀 Metodologia Prática

1. **Conceito antes do código:** Todo `README.md` conecta a anotação real do ecossistema Spring Boot com o mecanismo arquitetural limpo em Java.
2. **Mão na massa real (sem código pré-resolvido):** Cada `ExercicioXX.java` traz a estrutura base compilável e desafios `// TODO:` claros (incluindo desafios **Caça-Bug** de produção!).
3. **Execução direta no Sandbox:** Todos os exercícios são 100% autocontidos em Java 25, compilando diretamente com `javac` sem depender de download externo do Maven para treinar.

---

## 📚 Mapa dos 24 Exercícios

### Módulo 1 — Desacoplamento, Contratos & IoC (`ex01`–`ex05`)
- [`ex01`](./exercicios/ex01/README.md): **O Problema do Forte Acoplamento (`new MySqlRepository()` Fixo no Service)**
- [`ex02`](./exercicios/ex02/README.md): **Inversão de Dependência com `interface` e Injeção via Construtor**
- [`ex03`](./exercicios/ex03/README.md): **Construindo um Mini-Container IoC (Como `@Service` e `@Repository` Nascem)**
- [`ex04`](./exercicios/ex04/README.md): **Arquitetura em Camadas (`Controller` -> `Service` -> `Repository`)**
- [`ex05`](./exercicios/ex05/README.md): **Pegadinha de Produção (Caça-Bug) — Estado Mutável em Bean *Singleton* Vazando Dados Entre Usuários**

### Módulo 2 — Contratos REST, DTOs com Records & Validação (`ex06`–`ex10`)
- [`ex06`](./exercicios/ex06/README.md): **Pegadinha de Segurança — Expor `Entity` Direto vs Criar `RequestDTO` e `ResponseDTO` (`record`)**
- [`ex07`](./exercicios/ex07/README.md): **Mapper Limpo `Entity <-> DTO` e Imutabilidade de Contratos**
- [`ex08`](./exercicios/ex08/README.md): **Semântica REST e Status HTTP Corretos (`200`, `201`, `204`, `400`, `404`, `409`, `422`)**
- [`ex09`](./exercicios/ex09/README.md): **Motor de Validação de Entrada (Estilo Bean Validation `@NotBlank`, `@Email`, `@Positive`)**
- [`ex10`](./exercicios/ex10/README.md): **Tratamento Global de Exceções (Estilo `@ControllerAdvice` e `ProblemDetail` RFC 7807)**

### Módulo 3 — Regras de Negócio, `BigDecimal` & Transações (`ex11`–`ex15`)
- [`ex11`](./exercicios/ex11/README.md): **Precisão Financeira no Service com `BigDecimal` e `RoundingMode.HALF_EVEN`**
- [`ex12`](./exercicios/ex12/README.md): **Repositório em Memória Estilo Spring Data JPA (`save`, `findById` com `Optional`, `existsBy`)**
- [`ex13`](./exercicios/ex13/README.md): **Exceções de Negócio Semânticas (`RecursoNaoEncontradoException` e `ConflitoDeRegraException`)**
- [`ex14`](./exercicios/ex14/README.md): **Atomicidade Transacional (Estilo `@Transactional` com Rollback em Caso de Falha)**
- [`ex15`](./exercicios/ex15/README.md): **Pegadinha de Concorrência (Caça-Bug) — *Race Condition* no Estoque e *Optimistic Locking* (`@Version`)**

### Módulo 4 — Segurança RBAC/JWT, Paginação & Filtros (`ex16`–`ex20`)
- [`ex16`](./exercicios/ex16/README.md): **Armazenamento Seguro de Senhas com Salt + SHA-256 (Nunca Texto Puro!)**
- [`ex17`](./exercicios/ex17/README.md): **Anatomia e Validação de Token Bearer / JWT (Payload, Expiração e Assinatura)**
- [`ex18`](./exercicios/ex18/README.md): **Autorização RBAC (`ADMIN`, `GERENTE`, `CLIENTE`) e Prevenção Contra IDOR**
- [`ex19`](./exercicios/ex19/README.md): **Paginação Estruturada (`Page<T>`, `page`, `size`, `totalElements`, `totalPages`)**
- [`ex20`](./exercicios/ex20/README.md): **Filtros Dinâmicos Compostos (Estilo JPA *Specifications*)**

### Módulo 5 — Testes Unitários, Resiliência & Projeto Final (`ex21`–`ex24`)
- [`ex21`](./exercicios/ex21/README.md): **Testes Automatizados de `Service` com *Fake Repository* (Padrão Arrange-Act-Assert)**
- [`ex22`](./exercicios/ex22/README.md): **Idempotência em Pagamentos (`Idempotency-Key` Contra Cobrança Duplicada)**
- [`ex23`](./exercicios/ex23/README.md): **Observabilidade — `/actuator/health` (Readiness) e Logs Estruturados com `traceId`**
- [`ex24`](./exercicios/ex24/README.md): **Projeto Final Spring Boot — API Comercial Completa com Testes de Aceite**

---

## 🛠️ Como Executar Localmente (Opcional)

```bash
cd exercicios/ex01
javac -encoding UTF-8 Exercicio01.java
java Exercicio01
```

Salve suas próprias variações ou anotações dentro da pasta `resolucao/` de cada exercício!

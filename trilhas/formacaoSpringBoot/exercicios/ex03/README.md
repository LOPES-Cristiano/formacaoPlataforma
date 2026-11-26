# Exercício 03 — Construindo um Mini-Container IoC (Como `@Service` e `@Repository` Nascem)

## 🎯 Objetivo
Construir um mini-container de Inversão de Controle (`MiniApplicationContext`) em Java puro para entender como o Spring Boot registra, resolve e reutiliza *beans* Singleton.

## 📖 Conceito (Aprenda antes de codar)
Quando você executa `SpringApplication.run(App.class, args)`, o Spring Boot cria um **Container IoC** chamado `ApplicationContext`. Por baixo dos panos, não há mágica: ele faz *component scan* procurando classes anotadas com `@Component`, `@Repository`, `@Service` e `@RestController`, instancia primeiro quem não tem dependências (como repositórios), injeta-os nos serviços e guarda essas instâncias únicas (*Singletons*) em um mapa indexado pelo tipo!

```java
// No Spring Boot, isso acontece automaticamente na subida da aplicacao:
ApplicationContext context = SpringApplication.run(MinhaApiApplication.class, args);
EstoqueService s1 = context.getBean(EstoqueService.class);
EstoqueService s2 = context.getBean(EstoqueService.class);
// s1 == s2 e TRUE! O escopo padrao de todo Bean no Spring e Singleton.
```

Se alguém pede ao container uma classe que não foi registrada (por exemplo, esqueceu de colocar `@Service` na classe), o Spring lança `NoSuchBeanDefinitionException`. Ao programar seu próprio `MiniApplicationContext` usando `Map<Class<?>, Object>` e `Class#cast`, você nunca mais ficará perdido diante de erros de injeção de *beans*!

## 📝 O que fazer
1. Em `MiniApplicationContext.registrarBean(Class<T> tipo, T instancia)`, valide que `tipo` e `instancia` não são nulos (`Objects.requireNonNull`) e armazene o par no mapa `beans`.
2. Em `MiniApplicationContext.obterBean(Class<T> tipo)`, busque a instância no mapa `beans`. Se não existir, lance `IllegalStateException("Bean nao encontrado para: " + tipo.getSimpleName())`; se existir, retorne `tipo.cast(instancia)`.
3. No `main`, registre `EstoqueRepository` no container, depois registre `EstoqueService` buscando o repositório do próprio container via `context.obterBean(EstoqueRepository.class)`.

## 💡 Dica
O método `tipo.cast(objeto)` da API de reflexão do Java faz um cast seguro em tempo de execução sem gerar warning de *unchecked cast*. **Erro clássico de produção em Spring Boot:** esquecer `@Service` ou `@Repository` na classe (ou criá-la em um pacote fora do pacote base da `@SpringBootApplication`), causando `NoSuchBeanDefinitionException` logo no boot do servidor.

## ✅ Resultado esperado
```text
Total de beans registrados: 2
Mesma instancia Singleton: true
Reserva concluida para SKU-TV55 (restante: 8)
Falha esperada: Bean nao encontrado para: RelatorioNaoRegistradoService
```

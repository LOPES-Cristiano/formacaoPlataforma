# Exercício 05 — Pegadinha de Produção (Caça-Bug) — Estado Mutável em Bean *Singleton* Vazando Dados Entre Usuários

## 🎯 Objetivo
Diagnosticar e corrigir um bug crítico de vazamento de estado entre clientes em um `@Service` Singleton, tornando o bean completamente *stateless*.

## 📖 Conceito (Aprenda antes de codar)
Todo `@Service`, `@Repository` e `@RestController` no **Spring Boot** nasce por padrão no escopo **Singleton**: existe **uma única instância na memória da JVM** atendendo centenas de requisições HTTP simultâneas (em threads do Tomcat ou *Virtual Threads* do Java 21/25).

Se um desenvolvedor cria variáveis de instância mutáveis dentro de um `@Service` para guardar dados da requisição atual (como `private boolean freteGratis;` ou `private double subtotalAtual;`), acontece um desastre em produção:

```java
// ANTI-PADRAO PERIGOSO EM SPRING BOOT (NAO FACA ISSO!):
@Service
public class CotacaoFreteService {
    private boolean freteGratisAtivo; // COMPARTILHADO ENTRE TODOS OS USUARIOS!

    public double cotar(String cliente, double pesoKg, String cupom) {
        if ("FRETEGRATIS".equals(cupom)) {
            this.freteGratisAtivo = true; // Nunca mais volta para false!
        }
        // O proximo cliente sem cupom vai herdar o frete gratis do cliente anterior!
    }
}
```

A regra de ouro para Beans Singleton é ser **Stateless (sem estado mutável de requisição)**: apenas dependências `private final` moram nos atributos da classe; qualquer cálculo de um cliente específico deve usar **variáveis locais** na pilha (*stack*) do método!

## 📝 O que fazer
1. Analise o bug em `CotacaoFreteService`: os campos mutáveis `freteGratisAtivo` e `pesoAcumulado` fazem o pedido da Ana contaminar os cálculos do Bruno e da Carla no mesmo bean Singleton.
2. Remova completamente os atributos mutáveis de instância de `CotacaoFreteService` (mantenha apenas as constantes `TAXA_FIXA` e `CUSTO_POR_KG`, se desejar).
3. Reescreva `calcularFrete(String cliente, double pesoKg, String cupom)` usando apenas variáveis locais: frete base = `20.00 + (pesoKg * 5.00)`; se `"FRETEGRATIS".equalsIgnoreCase(cupom)`, o valor final é `0.00`; se `"METADE".equalsIgnoreCase(cupom)`, o valor final é `freteBase * 0.50`; caso contrário, é `freteBase`. Formate com `Locale.US` no padrão `"Cliente: %s | Peso: %.1fkg | Frete: R$ %.2f"`.

## 💡 Dica
Variáveis declaradas *dentro* de um método vivem na *stack* exclusiva de cada thread — duas requisições simultâneas nunca interferem nas variáveis locais uma da outra. **Erro clássico de produção em Spring Boot:** guardar `usuarioLogadoId` ou `List<Erro> erros` como atributo de classe em um `@Service`, gerando vazamento de dados LGPD entre clientes em horários de pico.

## ✅ Resultado esperado
```text
Cliente: Ana | Peso: 4.0kg | Frete: R$ 0.00
Cliente: Bruno | Peso: 3.0kg | Frete: R$ 35.00
Cliente: Carla | Peso: 6.0kg | Frete: R$ 25.00
```

# Exercício 02 — Inversão de Dependência com `interface` e Injeção via Construtor

## 🎯 Objetivo
Aplicar o Princípio da Inversão de Dependência (DIP) coordenando múltiplos contratos via injeção por construtor imutável (`private final`) com validação fail-fast.

## 📖 Conceito (Aprenda antes de codar)
O **Princípio da Inversão de Dependência (DIP — letra D do SOLID)** afirma que módulos de alto nível (regras de negócio) não devem depender de módulos de baixo nível (drivers de pagamento, clientes SMTP); ambos devem depender de **abstrações (`interface`)**.

No **Spring Boot**, existem três formas históricas de injetar dependências: por campo (`@Autowired` no atributo), por *setter* e **por construtor**. A documentação oficial do Spring recomenda fortemente a **Injeção via Construtor** com campos `private final`:

```java
// Padrao moderno recomendado no Spring Boot (nem precisa escrever @Autowired quando ha 1 construtor!):
@Service
public class CheckoutService {
    private final GatewayPagamento gateway;
    private final NotificadorCliente notificador;

    public CheckoutService(GatewayPagamento gateway, NotificadorCliente notificador) {
        this.gateway = Objects.requireNonNull(gateway, "Gateway obrigatorio");
        this.notificador = Objects.requireNonNull(notificador, "Notificador obrigatorio");
    }
}
```

Por que o construtor vence o `@Autowired` em campo privado? Porque com campos `final` o objeto já nasce 100% válido (*fail-fast*), é seguro em ambientes concorrentes (*thread-safe*) e pode ser instanciado em testes unitários puros com `new CheckoutService(fakeGateway, fakeNotificador)` sem precisar subir o Spring nem usar reflexão.

## 📝 O que fazer
1. Em `CheckoutService`, declare os campos imutáveis `private final GatewayPagamento gateway;` e `private final NotificadorCliente notificador;`.
2. No construtor `CheckoutService(GatewayPagamento gateway, NotificadorCliente notificador)`, valide ambos com `Objects.requireNonNull(..., "Dependencia obrigatoria")` para falhar imediatamente caso alguém injete `null`.
3. Implemente `processarCompra(String cliente, double valor)`: chame `gateway.cobrar(cliente, valor)`. Se retornar `true`, retorne `notificador.notificar(cliente, String.format(Locale.US, "APROVADO R$ %.2f", valor))`; se retornar `false`, retorne `notificador.notificar(cliente, String.format(Locale.US, "RECUSADO R$ %.2f", valor))`.

## 💡 Dica
Sempre use `Locale.US` em `String.format` quando quiser ponto decimal (`150.00`) independente do idioma do servidor Windows/Linux. **Erro clássico de produção em Spring Boot:** espalhar `@Autowired private GatewayPagamento gateway;` em 12 campos de um `@Service` — além de esconder que a classe violou a Responsabilidade Única (inchada demais), nos testes unitários sem Spring todos os campos ficam `null` e estouram `NullPointerException` no meio da execução.

## ✅ Resultado esperado
```text
Email para Ana -> Status: APROVADO R$ 150.00
Email para Bruno -> Status: RECUSADO R$ 320.00
Protecao construtor OK: Dependencia obrigatoria
```

# Exercício 48 — Classes e Métodos abstract (Notificacao -> Email e SMS)

## 🎯 Objetivo
Impedir a instanciação acidental de conceitos genéricos usando `abstract class` e obrigar subclasses concretas a implementarem contratos com métodos `abstract`.

## 📖 Conceito (Aprenda antes de codar)
Pense no exercício anterior ou em um sistema de mensageria: faz algum sentido alguém dar `new Notificacao()` genérica sem dizer se é E-mail, SMS ou WhatsApp? Não! Uma "notificação genérica" é apenas um conceito abstrato para compartilhar código comum (`destinatario`, `mensagem`) e servir de base polimórfica.

Quando declaramos **`abstract class Notificacao`**, ganhamos dois superpoderes de modelagem:
1. **Bloqueio de instanciação direta**: se alguém tentar escrever `new Notificacao(...)`, o compilador trava na hora (*Notificacao is abstract; cannot be instantiated*).
2. **Métodos abstratos (`public abstract String disparar();`)**: métodos declarados **sem corpo `{ }`** (terminados em ponto e vírgula `;`) que funcionam como uma cláusula obrigatória — toda subclasse concreta (`NotificacaoEmail`, `NotificacaoSms`) **é forçada pelo compilador** a implementar `@Override disparar()`, enquanto ainda herda gratuitamente atributos, construtor e métodos concretos da classe abstrata!

```java
abstract class Relatorio {
    private final String titulo;

    protected Relatorio(String titulo) { this.titulo = titulo; }
    public String getTitulo() { return titulo; }

    public abstract String exportar(); // Sem corpo: obriga cada formato concreto a implementar!
}

class RelatorioPdf extends Relatorio {
    public RelatorioPdf(String titulo) { super(titulo); }

    @Override
    public String exportar() { return "[PDF] Gerando documento: " + getTitulo(); }
}
```

## 📝 O que fazer
1. Crie `abstract class Notificacao` contendo `private final String destinatario`, `private final String conteudo`, construtor, Getters (`getDestinatario()`, `getConteudo()`) e o método abstrato `public abstract String enviar();`.
2. Crie `class NotificacaoEmail extends Notificacao` recebendo `(String destinatario, String assunto, String conteudo)` e implementando `enviar()` para retornar `"[EMAIL para " + getDestinatario() + " | Assunto: " + assunto + "] " + getConteudo()`.
3. Crie `class NotificacaoSms extends Notificacao` recebendo `(String destinatario, String conteudo)` e implementando `enviar()` para retornar `"[SMS para " + getDestinatario() + "] " + getConteudo()`.
4. No `main`, armazene ambas em variáveis do tipo abstrato `Notificacao` e imprima o retorno de `enviar()` de cada uma.

## 💡 Dica
Repare que embora `new Notificacao(...)` seja proibido, uma classe abstrata PODE (e deve!) ter construtor (geralmente `protected`) para que suas subclasses chamem `super(destinatario, conteudo)` e inicializem os campos `private final` herdados!

## ✅ Resultado esperado
```text
[EMAIL para ana@empresa.com | Assunto: Pedido Aprovado] Seu pedido #501 saiu para entrega.
[SMS para +5511999990000] Codigo de confirmacao: 849201
```

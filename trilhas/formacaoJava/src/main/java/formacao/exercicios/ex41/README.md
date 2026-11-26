# Exercício 41 — Pilar 2 (Encapsulamento I) — private, Getters e o Perigo de Atributos Públicos

## 🎯 Objetivo
Blindar o estado interno dos objetos com o modificador de acesso `private`, expondo leitura segura via *Getters* (`get...` / `is...`) e proibindo adulteração direta.

## 📖 Conceito (Aprenda antes de codar)
Na `ContaBancaria` do exercício anterior, nossos métodos `sacar` e `depositar` estavam bem escritos, mas havia uma falha grave de segurança: como `saldo` não era privado, qualquer código externo ainda podia burlar todas as regras escrevendo `marina.saldo = -999999;` diretamente!

O **Pilar 2 — Encapsulamento** resolve isso escondendo os detalhes internos de armazenamento atrás de uma cápsula blindada. Quando marcamos todos os atributos de uma classe como **`private`**, o próprio compilador `javac` proíbe qualquer outra classe de ler ou sobrescrever aqueles campos diretamente!

Para permitir consulta segura sem permitir adulteração, expomos métodos públicos de leitura (**Getters**): `getProprietario()`, `getSaldo()`, e para booleanos usamos a convenção `isAtiva()`. E atenção a uma lição madura de POO: **encapsular NÃO é gerar `get` e `set` automáticos para tudo!** Criar `public void setSaldo(double novoSaldo)` destruiria o encapsulamento tanto quanto deixar o atributo público — mudanças de estado devem ocorrer por métodos de negócio com significado (`adicionarCreditos`, `bloquear`):

```java
class AssinaturaStreaming {
    private final String emailCliente;
    private boolean ativa;

    public AssinaturaStreaming(String emailCliente) {
        this.emailCliente = emailCliente;
        this.ativa = true;
    }

    public String getEmailCliente() { return emailCliente; }
    public boolean isAtiva() { return ativa; }
    public void cancelar() { this.ativa = false; } // Sem setAtiva solto!
}
```

## 📝 O que fazer
1. Crie a classe `CarteiraDigital` com todos os atributos `private`: `private final String proprietario`, `private double saldo` e `private boolean bloqueada`.
2. Crie o construtor `CarteiraDigital(String proprietario)` iniciando `saldo = 0.0` e `bloqueada = false`, e crie apenas os *Getters* de leitura: `getProprietario()`, `getSaldo()` e `isBloqueada()`.
3. Crie os métodos de domínio `adicionarCreditos(double valor)` (só soma se `!bloqueada && valor > 0`) e `bloquear()` (marca `this.bloqueada = true`).
4. No `main`, crie a carteira de `"Lucas"`, adicione `200.00`, chame `bloquear()`, tente adicionar mais `500.00` (que devem ser ignorados porque a carteira foi bloqueada!) e imprima os dados usando os Getters.

## 💡 Dica
Sempre que puder, marque atributos que não mudam de identidade após o construtor (como `proprietario`, `cpf` ou `id`) com `private final`. Isso combina encapsulamento com imutabilidade parcial!

## ✅ Resultado esperado
```text
Proprietario: Lucas
Carteira bloqueada: true
Saldo protegido: R$ 200.00
```

# Exercício 59 — Laços + Objetos — Simulando Turnos e Parcelas de Objetos

## 🎯 Objetivo
Combinar Orientação a Objetos (encapsulamento e métodos de negócio) com laços de repetição para simular a evolução de estado de um objeto ao longo de múltiplos turnos.

## 📖 Conceito (Aprenda antes de codar)
No Módulo 4 você aprendeu a modelar classes com atributos `private`, construtores e métodos que protegem as invariantes do objeto (encapsulamento). Na prática profissional, objetos raramente sofrem apenas uma chamada isolada: motores de jogos, orquestradores de nuvem e sistemas bancários executam **laços de simulação** onde, a cada turno ou mês, métodos do objeto são invocados para evoluir seu estado interno.

Manter a regra de negócio **dentro da classe** (e não espalhada dentro do `for` do `main`) deixa o laço limpo e seguro. O laço apenas dita o ritmo do tempo ("turno 1, turno 2..."), enquanto o próprio objeto sabe limitar seus valores mínimos/máximos e contabilizar alertas internos!

```java
static class TanqueCombustivel {
    private int litros;

    TanqueCombustivel(int inicial) {
        this.litros = inicial;
    }

    void consumir(int gasto) {
        this.litros = Math.max(0, this.litros - gasto); // Nunca fica negativo!
    }

    int getLitros() { return litros; }
}
```

## 📝 O que fazer
1. Complete a classe estática interna `ServidorCloud` com os atributos privados `String nome`, `int cargaCpu` e `int alertasCriticos`, construtor `(String nome, int cargaInicial)` e getters.
2. Implemente o método `void processarTurno(int variacao)` em `ServidorCloud`: some `variacao` à `cargaCpu`, mantendo o resultado travado entre `0` e `100` (`Math.max(0, Math.min(100, novaCarga))`). Se após o ajuste `cargaCpu >= 80`, incremente `alertasCriticos++`.
3. No `main`, instancie `new ServidorCloud("API-Pagamentos", 50)` e rode um laço `for` de `turno = 1` até `5`. Nos turnos ímpares (`turno % 2 != 0`), passe variação `+20`; nos turnos pares, passe `-10`.
4. A cada turno, imprima `"Turno " + turno + " -> CPU: " + servidor.getCargaCpu() + "% | Alertas acumulados: " + servidor.getAlertasCriticos()` e, após o laço, imprima a linha final de status do servidor.

## 💡 Dica
Note como `Math.clamp(valor, 0, 100)` (disponível no Java 21+ / Java 25!) ou `Math.max(0, Math.min(100, valor))` garante o encapsulamento da faixa `0..100` em uma única linha elegante!

## ✅ Resultado esperado
```text
Turno 1 -> CPU: 70% | Alertas acumulados: 0
Turno 2 -> CPU: 60% | Alertas acumulados: 0
Turno 3 -> CPU: 80% | Alertas acumulados: 1
Turno 4 -> CPU: 70% | Alertas acumulados: 1
Turno 5 -> CPU: 90% | Alertas acumulados: 2
Status final [API-Pagamentos]: CPU em 90% com 2 alertas criticos.
```

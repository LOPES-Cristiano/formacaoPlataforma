# Exercício 54 — Laços Guiados por Condição (`while` vs `do / while`)

## 🎯 Objetivo
Escolher corretamente entre `while` (teste antes de entrar) e `do / while` (teste após executar pelo menos uma vez) quando o número de iterações depende de um estado dinâmico.

## 📖 Conceito (Aprenda antes de codar)
Nem todo problema tem um número fixo de repetições conhecido antes de começar. Quantas descargas uma bateria aguenta até entrar em modo de economia? Quantas tentativas de reconexão serão necessárias até um servidor responder? Para laços guiados por uma **condição de estado**, o Java oferece `while` e `do / while`.

O laço **`while (condicao)`** é de **pré-teste**: ele avalia a condição **antes** da primeira execução. Se a condição já nascer `false`, o corpo do `while` executa **zero vezes**. Já o laço **`do { ... } while (condicao);`** é de **pós-teste**: ele executa o bloco primeiro e só verifica a condição no final. Isso garante que o bloco rode **pelo menos uma vez**, mesmo que a condição já seja falsa desde o início!

```java
boolean autenticado = true;

// Pré-teste: como !autenticado é false, NÃO entra nenhuma vez
while (!autenticado) {
    System.out.println("Pedindo senha no while...");
}

// Pós-teste: executa 1 vez ANTES de checar a condição no rodapé
do {
    System.out.println("Registrando auditoria inicial no do/while...");
} while (!autenticado); // Atenção ao ponto e vírgula obrigatório aqui!
```

Cuidado redobrado no `while`: como não existe a seção automática de passo do `for`, o corpo do laço **precisa modificar alguma variável envolvida na condição** (por exemplo, reduzir a bateria), senão o programa ficará preso em um loop infinito.

## 📝 O que fazer
1. **Cenário 1 (`while` — Drenagem de Bateria)**: Inicie `int bateria = 100` e `int ciclos = 0`. Enquanto `bateria >= 25`, subtraia `20` de `bateria`, incremente `ciclos++` e imprima `"Ciclo " + ciclos + " -> bateria restante: " + bateria + "%"`. Ao sair do laço, imprima `"Modo economia ativado com " + bateria + "% apos " + ciclos + " ciclos."`.
2. **Cenário 2 (`while` vs `do / while`)**: Declare `int tentativas = 0` e `boolean servidorOnline = true`.
3. Escreva primeiro um `while (!servidorOnline)` que incrementaria `tentativas` (ele não deve executar nenhuma vez) e imprima `"Execucoes do while: " + tentativas`.
4. Em seguida, escreva um `do { ... } while (!servidorOnline);` que incremente `tentativas++` e imprima `"Ping de verificacao #" + tentativas`. Por fim, imprima `"Execucoes apos do/while: " + tentativas`.

## 💡 Dica
O `do / while` é o único bloco de controle em Java que termina com ponto e vírgula obrigatório logo após `while (condicao);`. Esquecer esse `;` gera erro de compilação imediato!

## ✅ Resultado esperado
```text
Ciclo 1 -> bateria restante: 80%
Ciclo 2 -> bateria restante: 60%
Ciclo 3 -> bateria restante: 40%
Ciclo 4 -> bateria restante: 20%
Modo economia ativado com 20% apos 4 ciclos.
Execucoes do while: 0
Ping de verificacao #1
Execucoes apos do/while: 1
```

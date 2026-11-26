# Exercício 55 — Controle de Fluxo Interno com `break` e `continue`

## 🎯 Objetivo
Usar `continue` para descartar registros inválidos sem encerrar o processamento e `break` para abortar imediatamente o laço ao atingir uma trava de segurança.

## 📖 Conceito (Aprenda antes de codar)
Dentro de qualquer laço (`for`, `while` ou `do / while`), muitas vezes encontramos exceções de regra de negócio no meio do caminho: um registro de teste deve ser ignorado, ou um teto antifraude exige parar tudo naquele exato instante. Para isso servem os comandos de desvio `continue` e `break`.

O comando **`continue`** encerra **apenas a volta atual**: tudo o que estiver abaixo dele dentro do bloco é pulado, e o Java avança imediatamente para o passo de atualização (`i++`) e para a próxima iteração. Já o comando **`break`** encerra o **laço inteiro na hora**, saltando direto para a primeira linha de código após a chave de fechamento `}` do laço.

```java
for (int i = 1; i <= 10; i++) {
    if (i == 2) {
        continue; // Pula apenas o número 2 e segue para o 3
    }
    if (i == 5) {
        break;    // Para tudo no 5 (nunca processará 5..10)
    }
    System.out.print(i + " "); // Imprime: 1 3 4 
}
```

Usar cláusulas de guarda com `if (...) { continue; }` no topo do laço mantém o código plano e legível (evitando pirâmides de `if / else` aninhados).

## 📝 O que fazer
1. Declare `int somaProcessada = 0` e `int aprovadas = 0`. Percorra `passo` de `1` até `10` em um laço `for`, calculando `int valor = passo * 150` no início de cada volta.
2. Se `passo % 3 == 0` (lotes de teste), imprima `"Passo " + passo + ": lote de teste ignorado (continue)"` e execute `continue`.
3. Se `somaProcessada + valor > 1500` (teto diário de segurança), imprima `"Passo " + passo + ": limite excedido ao tentar somar " + valor + " (break)"` e execute `break`.
4. Caso passe pelas duas verificações, some `somaProcessada += valor`, incremente `aprovadas++` e imprima `"Passo " + passo + ": aprovado +" + valor + " (acumulado: " + somaProcessada + ")"`.
5. Fora do laço, imprima `"Resumo: " + aprovadas + " transacoes aprovadas | Total: " + somaProcessada`.

## 💡 Dica
A ordem das validações importa! Verifique primeiro se o lote é de teste (`continue`) antes de checar o limite financeiro (`break`), exatamente como um pipeline real descarta ruído antes de aplicar regras de saldo.

## ✅ Resultado esperado
```text
Passo 1: aprovado +150 (acumulado: 150)
Passo 2: aprovado +300 (acumulado: 450)
Passo 3: lote de teste ignorado (continue)
Passo 4: aprovado +600 (acumulado: 1050)
Passo 5: limite excedido ao tentar somar 750 (break)
Resumo: 3 transacoes aprovadas | Total: 1050
```

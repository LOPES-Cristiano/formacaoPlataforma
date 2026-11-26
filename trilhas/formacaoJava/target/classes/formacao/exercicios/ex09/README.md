# Exercício 09 — Atribuição Composta (+=, -=) e Pré vs Pós-Incremento (++i vs i++)

## 🎯 Objetivo
Atualizar variáveis acumuladoras com `+=` e `-=` e dominar a diferença exata na memória entre pós-incremento (`i++`) e pré-incremento (`++i`).

## 📖 Conceito (Aprenda antes de codar)
Atualizar o valor de uma variável com base no valor que ela já tinha é tão comum que o Java oferece operadores de **atribuição composta**: `saldo += 50` equivale a `saldo = saldo + 50`, assim como `-= `, `*=`, `/=` e `%=`. Quando a variação é de exatamente `1` unidade (para cima ou para baixo), entram em cena os operadores unários de incremento (`++`) e decremento (`--`).

Quando usados isoladamente em uma linha própria (`contador++;` ou `++contador;`), ambos produzem exatamente o mesmo efeito final: a variável sobe `1`. A pegadinha aparece quando `++` está **dentro de outra expressão** (como uma atribuição ou `println`):
- **Pós-incremento (`i++`)**: primeiro entrega uma **cópia do valor antigo** para a expressão atual e, logo em seguida, incrementa a variável original na Stack.
- **Pré-incremento (`++i`)**: primeiro **incrementa a variável na Stack** e já entrega o **valor novo atualizado** para a expressão!

Acompanhe passo a passo o estado da memória neste exemplo:

```java
public class PainelSenhas {
    public static void main(String[] args) {
        int fila = 20;
        int chamadoAgora = fila++; // Entrega 20 primeiro; 'fila' passa a valer 21 na Stack
        int proximoVip = ++fila;   // Incrementa 'fila' para 22 primeiro; entrega 22!

        System.out.println("Chamado: " + chamadoAgora); // 20
        System.out.println("VIP: " + proximoVip);       // 22
        System.out.println("Fila atual: " + fila);      // 22
    }
}
```

## 📝 O que fazer
1. Comece com `int saldoPontos = 100;`, adicione `50` usando `+=` e depois desconte `20` usando `-=`.
2. Declare `int senhaBase = 10;` e capture `int ticketPos = senhaBase++;` (pós-incremento).
3. Na sequência, sobre a mesma `senhaBase`, capture `int ticketPre = ++senhaBase;` (pré-incremento).
4. Imprima `saldoPontos`, `ticketPos`, `ticketPre` e o valor final de `senhaBase` conforme o resultado esperado.

## 💡 Dica
No código profissional do dia a dia, evite misturar vários `i++` e `++i` na mesma linha matemática (ex.: `int x = i++ + ++i;`), pois prejudica a leitura humana. Entender a diferença, porém, é essencial para ler código legado e acertar questões técnicas!

## ✅ Resultado esperado
```text
Saldo de pontos: 130
Ticket pos-incremento: 10
Ticket pre-incremento: 12
Senha final na memoria: 12
```

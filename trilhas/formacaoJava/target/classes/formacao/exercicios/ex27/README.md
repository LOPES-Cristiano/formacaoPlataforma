# Exercício 27 — Faixas Mutuamente Exclusivas com if / else if / else

## 🎯 Objetivo
Classificar valores contínuos em múltiplas faixas ordenadas usando cadeias `if / else if / else` sem sobreposição nem testes redundantes.

## 📖 Conceito (Aprenda antes de codar)
Quando uma regra de negócio possui três, quatro ou mais classificações possíveis (como faixas de imposto de renda, notas escolares, IMC ou SLA de servidores), encadeamos `if / else if / else`. A grande vantagem dessa escada é a **exclusão mútua**: a JVM testa as condições de cima para baixo e, **no exato instante em que encontra a primeira verdadeira**, executa aquele bloco e **salta para fora de toda a cadeia**, sem perder tempo nem correr risco de cair nas faixas de baixo!

Dois cuidados são fundamentais ao montar faixas numéricas:
1. **Nunca troque `else if` por vários `if` soltos independentes!** Se você escrever `if (nota >= 90)` e na linha de baixo um novo `if (nota >= 70)` sem `else`, um aluno com nota `95` entrará nos **dois** blocos!
2. **Ordene as faixas da mais restrita para a mais ampla!** Se você testar `if (score >= 500)` antes de `else if (score >= 800)`, quem tem `850` já será capturado na primeira porta (`>= 500`) e a faixa `>= 800` virará código morto inacessível!

```java
public class NivelBateria {
    public static void main(String[] args) {
        int carga = 25;
        String status;

        if (carga >= 80) {
            status = "Cheia";
        } else if (carga >= 30) {
            status = "Normal"; // Nao precisa testar '&& carga < 80', pois se fosse >= 80 teria parado acima!
        } else if (carga >= 15) {
            status = "Economia de Energia";
        } else {
            status = "Critica";
        }
        System.out.println("Bateria (" + carga + "%): " + status);
    }
}
```

## 📝 O que fazer
1. Classifique `int latenciaMs = 180` em `String nivelSla`: até `100` inclusive (`<= 100`) -> `"Otimo"`; até `250` inclusive (`<= 250`) -> `"Aceitavel"`; até `500` inclusive (`<= 500`) -> `"Lento"`; acima disso (`else`) -> `"Critico"`.
2. Classifique `int scoreCredito = 740` em `String faixaRisco`: `>= 800` -> `"Risco Muito Baixo"`; `>= 700` -> `"Risco Baixo"`; `>= 500` -> `"Risco Moderado"`; abaixo disso (`else`) -> `"Risco Alto"`.
3. Imprima as duas classificações no formato do resultado esperado.

## 💡 Dica
Repare na elegância da escada: quando você desce para um `else if (scoreCredito >= 700)` logo abaixo de um `if (scoreCredito >= 800)`, você NÃO precisa escrever `scoreCredito >= 700 && scoreCredito < 800` — o simples fato de ter chegado no `else if` já garante matematicamente que o valor é menor que `800`!

## ✅ Resultado esperado
```text
SLA de rede (180ms): Aceitavel
Analise de credito (740): Risco Baixo
```

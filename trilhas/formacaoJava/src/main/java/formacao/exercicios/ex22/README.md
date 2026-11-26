# Exercício 22 — Custo de Memória e Desempenho — Primitivo (long) vs Wrapper (Long)

## 🎯 Objetivo
Quantificar o impacto real de memória RAM e Garbage Collector ao escolher entre tipos primitivos (`long` = 8 bytes) e Wrappers (`Long` = ~24 bytes por objeto).

## 📖 Conceito (Aprenda antes de codar)
No clássico livro *Effective Java*, Joshua Bloch dedica um capítulo inteiro a uma recomendação direta: **"Prefira tipos primitivos a tipos empacotados (Wrappers)"** sempre que não precisar de `null` nem de Generics. Mas por que essa escolha importa tanto em sistemas de alta performance?

Vamos olhar a anatomia da memória em uma JVM 64 bits moderna (com ponteiros comprimidos padrão):
- Um `long` primitivo ocupa exatos **8 bytes** puros de dados. Um array `long[1_000_000]` guarda um milhão de leituras contíguas na memória gastando cerca de **8 MB**, amigável ao cache L1/L2 do processador.
- Já cada objeto `Long` na Heap precisa carregar um **cabeçalho de objeto (*Object Header*)** de 12 bytes + 8 bytes do valor `long` + 4 bytes de alinhamento = **24 bytes por instância** (sem contar mais 4 bytes da referência apontando para ele!). Além de gastar **3 vezes mais memória**, escrever `Long soma = 0L;` (com `L` maiúsculo por engano!) num cálculo repetitivo cria milhões de objetos descartáveis na Heap para o *Garbage Collector* limpar!

```java
public class CustoWrapper {
    public static void main(String[] args) {
        // ERRADO em calculos intensivos: Long maiusculo faz autoboxing a cada '+='!
        // Long somaLenta = 0L;

        // CORRETO: 'long' minusculo opera direto nos registradores da CPU (zero alocacoes na Heap!)
        long somaRapida = 0L;
        somaRapida += 1500L;
        somaRapida += 2500L;
        System.out.println("Acumulado primitivo: " + somaRapida);
    }
}
```

## 📝 O que fazer
1. Dado `long quantidadeSensores = 1_000_000L;`, `int bytesPrimitivoLong = 8;` e `int bytesObjetoLong = 24;`, calcule `long memoriaPrimitivoBytes = quantidadeSensores * bytesPrimitivoLong;`.
2. Calcule `long memoriaWrapperBytes = quantidadeSensores * bytesObjetoLong;` e a economia `long economiaBytes = memoriaWrapperBytes - memoriaPrimitivoBytes;`.
3. Troque o acumulador `Long acumulador = 0L;` (que estava como Wrapper) para primitivo `long acumulador = 0L;` e some as leituras `1200L`, `3400L` e `5400L`.
4. Imprima os custos de memória, a economia e a soma acumulada conforme o resultado esperado.

## 💡 Dica
Um erro de digitação de uma única letra (`Long total = 0L;` em vez de `long total = 0L;`) compila sem avisos, mas pode deixar um processamento em lote até 5x a 10x mais lento por causa do autoboxing contínuo. Use Wrappers em DTOs e `List<Long>`, e primitivos em variáveis de cálculo!

## ✅ Resultado esperado
```text
Memoria 1M long primitivo (bytes): 8000000
Memoria 1M Long wrapper (bytes): 24000000
Economia na RAM (bytes): 16000000
Soma das leituras: 10000
```

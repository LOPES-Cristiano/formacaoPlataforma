# Exercício 02 — Inteiros Pequenos e Médios (byte, short e int)

## 🎯 Objetivo
Declarar variáveis inteiras com `byte`, `short` e `int`, compreendendo quantos bytes cada tipo ocupa na memória Stack e seus limites numéricos.

## 📖 Conceito (Aprenda antes de codar)
Java é uma linguagem **estaticamente e fortemente tipada**: toda variável precisa informar seu tipo antes da compilação para que a JVM reserve o espaço exato na memória **Stack** (pilha de execução rápida). Ao contrário de linguagens dinâmicas onde qualquer número ocupa 64 bits ou um objeto inteiro, Java possui tipos primitivos enxutos que gravam os bits diretamente na Stack sem sobrecarga.

Para números inteiros pequenos e médios (todos com sinal, positivos e negativos), existem três degraus:
- `byte` (**1 byte = 8 bits**): vai de `-128` até `127`. Muito usado em leitura de arquivos binários, imagens, criptografia e pacotes de rede.
- `short` (**2 bytes = 16 bits**): vai de `-32.768` até `32.767`. Útil em protocolos legados, processamento de áudio PCM e sensores embarcados.
- `int` (**4 bytes = 32 bits**): vai de `-2.147.483.648` até `2.147.483.647` (cerca de 2,14 bilhões). É o tipo padrão do Java para contadores, índices e quantidades do dia a dia.

Se você tentar guardar o literal `200` dentro de um `byte`, o compilador `javac` trava imediatamente a compilação com erro de *possible lossy conversion from int to byte*, impedindo que dados sejam truncados por acidente:

```java
public class TelemetriaMotor {
    public static void main(String[] args) {
        byte marchaAtual = 5;          // Cabe com folga em -128..127 (1 byte)
        short rotacaoRpm = 3200;       // Cabe em -32768..32767 (2 bytes)
        int quilometragem = 185400;    // Ultrapassa short, exige int (4 bytes)

        System.out.println("Marcha: " + marchaAtual + " | RPM: " + rotacaoRpm);
        System.out.println("Odometro: " + quilometragem + " km");
    }
}
```

## 📝 O que fazer
1. Declare uma variável `byte` chamada `andar` com o valor `3`.
2. Declare uma variável `short` chamada `codigoSetor` com o valor `1450`.
3. Declare uma variável `int` chamada `leiturasHoje` com o valor `128400`.
4. Imprima as três variáveis exatamente no formato mostrado no resultado esperado.

## 💡 Dica
Escolha sempre o tipo compatível com a escala do dado: no dia a dia corporativo `int` é o padrão para contagens gerais, mas entender os limites de `byte` (`127`) e `short` (`32767`) evita erros de compilação ao lidar com buffers de I/O e hardware.

## ✅ Resultado esperado
```text
Andar (byte): 3
Setor (short): 1450
Leituras hoje (int): 128400
```

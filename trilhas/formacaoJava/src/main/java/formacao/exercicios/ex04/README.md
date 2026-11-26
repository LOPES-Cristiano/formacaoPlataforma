# Exercício 04 — Decimais na Memória (float com f vs double Padrão)

## 🎯 Objetivo
Diferenciar `float` (32 bits) e `double` (64 bits) na representação de ponto flutuante IEEE 754 e aplicar corretamente o sufixo `f`.

## 📖 Conceito (Aprenda antes de codar)
Para representar números com casas decimais (ponto flutuante segundo o padrão **IEEE 754**), o Java oferece dois tipos primitivos: `float` (precisão simples, **4 bytes / 32 bits**, cerca de 6 a 7 dígitos significativos de precisão) e `double` (precisão dupla, **8 bytes / 64 bits**, cerca de 15 a 16 dígitos significativos de precisão).

Assim como todo literal inteiro nasce como `int`, em Java **todo literal decimal escrito com ponto (como `23.5`) nasce por padrão como `double`**! Por isso, escrever `float temperatura = 23.5;` gera erro de compilação (*possible lossy conversion from double to float*): você estaria tentando espremer 64 bits dentro de uma gaveta de 32 bits. Para criar um literal `float`, é obrigatório anexar o sufixo `f` ou `F` (ex.: `23.5f`).

Na prática moderna, `double` é o tipo padrão para cálculos científicos, coordenadas geográficas (GPS), física e medidas gerais porque processadores de 64 bits operam `double` na mesma velocidade de `float` e com muito mais precisão. O `float` fica reservado para motores gráficos 3D (GPUs/shaders) ou grandes matrizes de sensores onde economizar metade da RAM faz diferença:

```java
public class EstacaoMeteorologica {
    public static void main(String[] args) {
        float umidadeRelativa = 68.4f;        // 32 bits: exige o sufixo 'f'
        double pressaoAtmosferica = 1013.258; // 64 bits: padrao natural de decimais

        System.out.println("Umidade: " + umidadeRelativa + "%");
        System.out.println("Pressao: " + pressaoAtmosferica + " hPa");
    }
}
```

## 📝 O que fazer
1. Declare uma variável `float` chamada `temperaturaSensor` com o valor `23.5f`.
2. Declare uma variável `double` chamada `coordenadaLatitude` com o valor `-23.550521`.
3. Declare uma variável `double` chamada `consumoKwh` com o valor `148.75`.
4. Imprima as três variáveis no console seguindo exatamente os rótulos do resultado esperado.

## 💡 Dica
Em código Java, o separador decimal é SEMPRE o ponto (`.`), nunca a vírgula. Esquecer o `f` ao final do valor de um `float` (`23.5` em vez de `23.5f`) é campeão absoluto de erros de compilação em provas e entrevistas!

## ✅ Resultado esperado
```text
Temperatura (float): 23.5
Latitude (double): -23.550521
Consumo (kWh): 148.75
```

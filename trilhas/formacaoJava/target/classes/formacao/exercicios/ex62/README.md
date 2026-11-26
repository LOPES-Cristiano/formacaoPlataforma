# Exercício 62 — Algoritmos em Array — Soma, Maior, Menor e Inversão

## 🎯 Objetivo
Implementar algoritmos clássicos sobre arrays sem depender de bibliotecas externas: busca segura de maior/menor valor e inversão *in-place* com técnica de dois ponteiros.

## 📖 Conceito (Aprenda antes de codar)
Três operações aparecem constantemente em desafios técnicos com arrays: somar elementos, encontrar os extremos (maior e menor) e inverter a ordem dos elementos sem desperdiçar memória criando um segundo array.

Para encontrar o **maior** e o **menor** valor com segurança, **sempre inicialize ambos com o primeiro elemento do próprio array** (`int maior = dados[0]; int menor = dados[0];`). Nunca inicialize `menor = 0` (se o array tiver apenas números positivos como `{14, 22, 29}`, o `0` venceria falsamente!) nem `maior = 0` (se todas as temperaturas fossem negativas como `{-5, -12, -3}`, `0` também estaria errado!).

Já para **inverter um array *in-place*** (no próprio lugar), usamos a elegante técnica dos **dois ponteiros**: `esq` começa em `0` e `dir` começa em `dados.length - 1`. Enquanto `esq < dir`, trocamos `dados[esq]` com `dados[dir]` usando uma variável auxiliar `temp`, avançamos `esq++` e recuamos `dir--`.

```java
int esq = 0;
int dir = dados.length - 1;
while (esq < dir) {
    int temp = dados[esq];
    dados[esq] = dados[dir];
    dados[dir] = temp;
    esq++;
    dir--;
}
```

## 📝 O que fazer
1. Utilize o array `int[] temperaturas = {22, 17, 29, 14, 25, 19}`.
2. Percorra o array calculando a `soma` total, a `menor` temperatura e a `maior` temperatura (inicializando `menor` e `maior` com `temperaturas[0]`).
3. Inverta o próprio array `temperaturas` *in-place* usando os índices `esq` e `dir` e uma variável `temp`.
4. Imprima a soma, o menor/maior valor e o array invertido usando `Arrays.toString(temperaturas)` exatamente como no resultado esperado.

## 💡 Dica
A troca (*swap*) entre duas variáveis exige guardar uma delas antes de sobrescrever (`int temp = a; a = b; b = temp;`). Se você fizer `a = b; b = a;` direto, perderá o valor original de `a`!

## ✅ Resultado esperado
```text
Soma das temperaturas: 126
Menor: 14 | Maior: 29
Array invertido: [19, 25, 14, 29, 17, 22]
```

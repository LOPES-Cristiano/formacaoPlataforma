# Exercício 28 — Combinando Regras com Operadores Lógicos (&&, ||, !)

## 🎯 Objetivo
Expressar regras de negócio compostas combinando conjunção (`&&` — E), disjunção (`||` — OU) e negação lógica (`!` — NÃO).

## 📖 Conceito (Aprenda antes de codar)
Raramente uma decisão corporativa depende de uma única variável isolada. Para conectar múltiplas condições booleanas em uma regra coesa, o Java fornece três operadores lógicos principais:
- **`&&` (E lógico / AND)**: rigoroso — retorna `true` **somente se TODAS** as condições forem verdadeiras ao mesmo tempo. Basta uma falhar para o todo ser `false`.
- **`||` (OU lógico / OR)**: flexível — retorna `true` **se PELO MENOS UMA** das condições for verdadeira. Só dá `false` quando todas falham.
- **`!` (NÃO lógico / NOT)**: inverte o valor booleano (`!true` vira `false`, `!false` vira `true`).

Em código limpo (*Clean Code*), prefira escrever `!contaBloqueada` em vez de `contaBloqueada == false`. Ler em voz alta `if (temIngresso && !contaBloqueada)` soa exatamente como português fluente (*"se tem ingresso e não está com conta bloqueada"*):

```java
public class ControlePortaria {
    public static void main(String[] args) {
        boolean crachaAtivo = true;
        boolean biometriaOk = true;
        boolean ferias = false;
        boolean visitanteAutorizado = false;

        boolean entraComoFuncionario = crachaAtivo && biometriaOk && !ferias;
        boolean liberaCatraca = entraComoFuncionario || visitanteAutorizado;

        System.out.println("Catraca liberada: " + liberaCatraca);
    }
}
```

## 📝 O que fazer
1. Calcule `boolean embarqueLiberado` exigindo simultaneamente (`&&`): `temCartaoEmbarque`, `documentoComFoto` e que o passageiro **não** esteja na `listaRestricao` (`!listaRestricao`).
2. Calcule `boolean acessoSalaVip` permitindo a entrada se (`||`) `clienteDiamante` for verdadeiro **ou** `comprouPasseAvulso` for verdadeiro.
3. Imprima os dois status de autorização seguindo o formato do resultado esperado.

## 💡 Dica
Não confunda `&&` e `||` (operadores lógicos de curto-circuito, padrão para booleanos) com `&` e `|` simples (operadores bit-a-bit que também avaliam ambos os lados sem parar). Para regras condicionais, use sempre os duplos `&&` e `||`!

## ✅ Resultado esperado
```text
Embarque no portao autorizado: true
Acesso a Sala VIP liberado: true
```

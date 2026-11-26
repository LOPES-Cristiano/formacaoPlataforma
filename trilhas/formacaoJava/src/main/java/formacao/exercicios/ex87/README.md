# Exercício 87 — Projeto Integrador 1 — Validador Real de CPF (Dígitos Verificadores)

## 🎯 Objetivo
Implementar o algoritmo oficial brasileiro de validação e formatação de CPF (Módulo 11), tratando higienização de máscara, bloqueio de sequências repetidas e cálculo dos dois dígitos verificadores.

## 📖 Conceito (Aprenda antes de codar)
No nosso primeiro **Projeto Integrador**, vamos implementar um componente presente em praticamente todo sistema comercial brasileiro: o **Validador Real de CPF**! Nada de aceitar qualquer String com 11 números — vamos calcular os **dois dígitos verificadores oficiais (Módulo 11)**.

Como funciona o algoritmo oficial:
1. **Higienização**: removemos pontos, traços e espaços mantendo apenas dígitos (`cpf.replaceAll("\\D", "")`). Se não tiver exatamente `11` dígitos, é inválido.
2. **Bloqueio de dígitos todos iguais**: CPFs como `"00000000000"` ou `"11111111111"` passam na conta matemática abaixo por coincidência aritmética, mas são **inválidos**! Verifique se todos os caracteres são idênticos e rejeite.
3. **1º Dígito Verificador (índice 9)**: multiplique os 9 primeiros dígitos pelos pesos decrescentes de `10` até `2` e some tudo. Calcule `int d1 = (soma * 10) % 11; if (d1 == 10) d1 = 0;`.
4. **2º Dígito Verificador (índice 10)**: multiplique os 10 primeiros dígitos (incluindo o 1º verificador!) pelos pesos decrescentes de `11` até `2` e some tudo. Calcule `int d2 = (soma * 10) % 11; if (d2 == 10) d2 = 0;`. Se `d1` bater com o 10º dígito (`charAt(9) - '0'`) e `d2` bater com o 11º (`charAt(10) - '0'`), o CPF é autêntico!

```java
// Conversão rápida e elegante de caractere numérico ('0'..'9') para int (0..9):
int digito = limpo.charAt(i) - '0';
```

## 📝 O que fazer
1. Implemente `static String limparDigitos(String bruto)` removendo tudo que não for dígito (`replaceAll("\\D", "")`).
2. Implemente `static boolean validarCpf(String bruto)` aplicando as 4 etapas: tamanho `11`, rejeição de 11 dígitos repetidos, cálculo do 1º dígito (pesos `10..2`) e cálculo do 2º dígito (pesos `11..2`).
3. Implemente `static String formatarCpf(String bruto)` que higieniza os 11 dígitos e devolve no padrão `"XXX.XXX.XXX-XX"` (`substring`).
4. No `main`, avalie na ordem as entradas `"529.982.247-25"`, `"52998224799"`, `"111.111.111-11"` e `"12345"`, imprimindo o resultado exato esperado.

## 💡 Dica
Para checar rapidamente se todos os 11 dígitos são iguais sem expressão regular complexa, basta testar `limpo.chars().distinct().count() == 1`!

## ✅ Resultado esperado
```text
Entrada [529.982.247-25] -> Valido: true | Formatado: 529.982.247-25
Entrada [52998224799] -> Valido: false
Entrada [111.111.111-11] -> Valido: false
Entrada [12345] -> Valido: false
```

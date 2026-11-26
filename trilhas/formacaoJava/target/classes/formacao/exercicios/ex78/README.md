# Exercício 78 — API Moderna de Datas (`LocalDate`, `Period`, `ChronoUnit` e `DateTimeFormatter`)

## 🎯 Objetivo
Manipular datas civis sem fuso horário com a API imutável `java.time` (`LocalDate`), calculando adições, períodos calendário (`Period`), dias corridos (`ChronoUnit.DAYS`) e formatação brasileira.

## 📖 Conceito (Aprenda antes de codar)
Se você encontrar `java.util.Date` ou `java.util.Calendar` em códigos antigos, cuidado: naquelas classes legadas de 1995/1997, objetos eram mutáveis e janeiro era o mês `0` (fazendo `15, 3` significar abril em vez de março!). Na plataforma Java moderna (`java.time`), usamos **`LocalDate`** para datas puras (nascimento, vencimento de boleto, contratação): imutável, legível e onde março é realmente o mês `3`!

Três regras de ouro para dominar `java.time`:
1. **Imutabilidade (igual à `String`!)**: chamar `data.plusMonths(6)` **não altera** `data`; ele devolve um **novo `LocalDate`** que precisa ser atribuído a uma variável!
2. **`Period` vs `ChronoUnit.DAYS`**: `Period.between(inicio, fim)` calcula a distância humana de calendário (`2 anos, 3 meses e 10 dias`), enquanto `ChronoUnit.DAYS.between(inicio, fim)` devolve um `long` com o **total exato de dias corridos** (incluindo anos bissextos)!
3. **`DateTimeFormatter`**: converte de texto brasileiro (`"dd/MM/yyyy"`) para `LocalDate` com `LocalDate.parse(texto, fmt)` e vice-versa com `data.format(fmt)`.

```java
DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy");
LocalDate inicio = LocalDate.parse("10/01/2025", fmt);
LocalDate vencimento = inicio.plusDays(30); // Novo objeto!
System.out.println(vencimento.format(fmt)); // 09/02/2025
```

## 📝 O que fazer
1. Crie um `DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy")`.
2. Converta a String `"15/03/2024"` em `LocalDate contratacao` usando `LocalDate.parse(..., fmt)` e crie `LocalDate referencia = LocalDate.of(2026, 6, 25)`.
3. Calcule `LocalDate renovacao = contratacao.plusMonths(6).plusDays(10)`.
4. Calcule `Period tempoCasa = Period.between(contratacao, referencia)` e `long diasCorridos = ChronoUnit.DAYS.between(contratacao, referencia)`.
5. Imprima as 4 linhas formatadas exatamente como no resultado esperado.

## 💡 Dica
Cuidado com as letras do padrão em `DateTimeFormatter`: `MM` maiúsculo é mês do ano (`01..12`), enquanto `mm` minúsculo significa minutos da hora! E `dd` minúsculo é dia do mês (`DD` maiúsculo seria dia do ano de 1 a 365!).

## ✅ Resultado esperado
```text
Contratacao: 15/03/2024
Primeira renovacao (+6m +10d): 25/09/2024
Tempo acumulado: 2 anos, 3 meses e 10 dias
Total de dias corridos: 832
```

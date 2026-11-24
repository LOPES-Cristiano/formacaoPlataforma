# Exercício 55 — Datas com LocalDate e Period

## 🎯 Objetivo
Manipular datas modernas com `java.time.LocalDate`, `Period` e `DateTimeFormatter`.

## 📝 O que fazer
Abra o arquivo `Exercicio55.java` e complete os `// TODO:`:
- Crie datas representando a data de admissão de um colaborador e a data atual (`LocalDate.now()`).
- Calcule o tempo de casa usando `Period.between(admissao, hoje)` exibindo anos, meses e dias.
- Calcule a data do próximo vencimento de férias somando 1 ano (`plusYears(1)`) e formate todas as datas no padrão brasileiro `dd/MM/yyyy`.

## ✅ Resultado esperado
```text
Admissão: 15/03/2022
Tempo de casa: 4 anos, 8 meses e 9 dias
Próximo ciclo anual: 15/03/2027
```

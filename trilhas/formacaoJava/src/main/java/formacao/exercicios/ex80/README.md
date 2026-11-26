# Exercício 80 — Desafio de Robustez — Sistema de Agendamento com Datas, Enums e Exceções

## 🎯 Objetivo
Integrar `enum` rico, `LocalDate` (`DayOfWeek`) e exceções customizadas de domínio na construção de uma agenda corporativa resistente a falhas.

## 📖 Conceito (Aprenda antes de codar)
Hora de integrar todos os pilares de robustez do **Módulo 7** em um componente realista de backend: um **Motor de Agendamento de Consultas**!

Observe como as três ferramentas conversam em perfeita harmonia:
- O **`enum Especialidade`** elimina Strings soltas e embute o valor da consulta e a duração em minutos de cada atendimento.
- O **`LocalDate`** permite validar regras temporais reais sem contas manuais de calendário: `data.isBefore(hoje)` detecta datas no passado, enquanto `data.getDayOfWeek()` identifica sábados (`DayOfWeek.SATURDAY`) e domingos (`DayOfWeek.SUNDAY`).
- A **`AgendamentoInvalidoException`** garante que nenhum agendamento proibido entre na lista oficial da clínica, reportando ao chamador exatamente o motivo da recusa!

```java
DayOfWeek dia = dataDesejada.getDayOfWeek();
if (dia == DayOfWeek.SATURDAY || dia == DayOfWeek.SUNDAY) {
    throw new AgendamentoInvalidoException("Clinica fechada no fim de semana: " + dataFmt);
}
```

## 📝 O que fazer
1. Complete o `enum Especialidade` com `CLINICA_GERAL(180.00, 30)` e `CARDIOLOGIA(320.00, 45)`.
2. Complete `AgendamentoInvalidoException extends RuntimeException` recebendo a mensagem de erro.
3. Na classe interna `AgendaClinica` (que recebe `LocalDate dataReferencia` no construtor), implemente `agendar(String paciente, Especialidade esp, LocalDate data)`: valide se `paciente == null || paciente.isBlank()` (`"Nome do paciente obrigatorio"`), se `data.isBefore(dataReferencia)` (`"Data no passado nao permitida: dd/MM/yyyy"`) e se cai em sábado ou domingo (`"Fim de semana indisponivel: dd/MM/yyyy"`). Se válido, salve na lista interna e imprima confirmação!
4. No `main`, usando `hoje = LocalDate.of(2026, 8, 10)` (segunda-feira), processe na ordem estas 4 tentativas capturando `AgendamentoInvalidoException`: 1) `("Marina", CLINICA_GERAL, 12/08/2026)`, 2) `("Carlos", CARDIOLOGIA, 05/08/2026)` (passado!), 3) `("Fernanda", CLINICA_GERAL, 15/08/2026)` (sábado!), e 4) `("Rafael", CARDIOLOGIA, 17/08/2026)`. Ao final, imprima total de confirmados e receita prevista com `Locale.US`.

## 💡 Dica
Reutilize o mesmo `DateTimeFormatter.ofPattern("dd/MM/yyyy")` como constante `static final` na classe para formatar datas tanto nas mensagens de sucesso quanto nas mensagens de exceção!

## ✅ Resultado esperado
```text
Confirmado: Marina | CLINICA_GERAL | 12/08/2026 | R$ 180.00
Recusado: Data no passado nao permitida: 05/08/2026
Recusado: Fim de semana indisponivel: 15/08/2026
Confirmado: Rafael | CARDIOLOGIA | 17/08/2026 | R$ 320.00
Resumo da agenda: 2 consulta(s) | Receita prevista: R$ 500.00
```

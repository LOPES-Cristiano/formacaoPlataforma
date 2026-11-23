# Exercício 20 — Projeto Final: Script de Relatório e Rotação de Logs

## 🎯 Objetivo
Unir navegação, `mkdir -p`, `grep`, `wc -l`, `cp`, `chmod` e `echo` em um script completo de manutenção.

## 📖 Conceito (Aprenda antes de codar)
Rotação de logs é uma tarefa real de administração Linux: arquivar logs antigos com permissão restrita e gerar um resumo operacional para a equipe.

## 📝 O que fazer
Abra o arquivo `exercicio20.sh` e complete os `# TODO:`:
1. Crie o diretório `archive` com `mkdir -p archive`.
2. Copie `producao.log` para `archive/producao.bak` e ajuste sua permissão para `600`.
3. Conte o total de linhas de `producao.log` em `TOTAL=$(wc -l producao.log)` e o total de erros em `ERROS=$(grep -c "ERROR" producao.log)`.
4. Imprima `=== RELATORIO DE LOGS ===`, `Total de eventos: $TOTAL`, `Total de erros: $ERROS` e `Backup: $(stat -c "%a %n" archive/producao.bak)`.

## 💡 Dica
Reúna tudo que você praticou nos exercícios 01 ao 19 — cada linha é um comando que você já domina!

## ✅ Resultado esperado
```text
=== RELATORIO DE LOGS ===
Total de eventos: 5
Total de erros: 2
Backup: 600 archive/producao.bak
```

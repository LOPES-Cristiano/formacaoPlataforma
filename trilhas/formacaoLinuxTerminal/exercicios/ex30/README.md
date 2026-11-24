# Exercício 30 — Projeto Avançado: Auditoria Completa de Logs de Acesso

## 🎯 Objetivo
Combinar `awk`, `grep`, `sort`, `uniq -c` e `wc -l` em um script de auditoria de logs HTTP estilo Nginx/Apache.

## 📖 Conceito (Aprenda antes de codar)
Durante um incidente em produção, engenheiros analisam logs de acesso diretamente no terminal para responder 3 perguntas rápidas:
1. Quantas requisições totais foram recebidas?
2. Quantas retornaram erro de servidor (`5xx`) ou cliente (`4xx`)?
3. Qual IP gerou mais requisições suspeitas (status `401` ou `403`)?

## 📝 O que fazer
Abra o arquivo `exercicio30.sh` e complete os `# TODO:`:
1. Conte o total de requisições em `access.log` (`TOTAL`).
2. Conte quantas requisições tiveram status `500` ou `502` (`ERROS_5XX`) usando `awk '$4 >= 500'`.
3. Identifique o IP com mais respostas `401` ou `403` (`IP_SUSPEITO`) usando `awk`, `sort`, `uniq -c`, `sort -rn` e `head -n 1`.
4. Imprima o relatório no formato exato abaixo.

## 💡 Dica
No formato do arquivo `access.log`, a coluna 1 é o IP (`$1`) e a coluna 4 é o status HTTP (`$4`).

## ✅ Resultado esperado
```text
=== AUDITORIA DE ACESSO ===
Total de requisicoes: 7
Erros 5xx: 2
IP suspeito (401/403): 203.0.113.9 (3 tentativas)
```

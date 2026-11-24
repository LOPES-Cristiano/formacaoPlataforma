# Exercício 29 — Script de Backup Automatizado com Timestamp

## 🎯 Objetivo
Criar um script de backup que empacota arquivos com `tar -czf`, gera nome único usando `date` e verifica a integridade do arquivo gerado.

## 📖 Conceito (Aprenda antes de codar)
Backups periódicos (via `cron`) usam timestamps no padrão ISO compacto (`YYYYMMDD_HHMMSS`) para nunca sobrescrever cópias anteriores:
- `TIMESTAMP=$(date +%Y%m%d_%H%M%S)` (ou um valor fixo/override para testes reproduzíveis).
- `tar -czf destino.tar.gz origem/` cria um arquivo compactado com gzip.
- `tar -tzf destino.tar.gz` lista o conteúdo do pacote para validar que foi criado corretamente.

## 📝 O que fazer
Abra o arquivo `exercicio29.sh` e complete os `# TODO:`:
1. Crie o diretório `backups` com `mkdir -p backups`.
2. Defina `TS="${BACKUP_TS:-$(date +%Y%m%d_%H%M%S)}"` e `ARQUIVO="backups/dados_${TS}.tar.gz"`.
3. Compacte a pasta `dados_app` em `$ARQUIVO` usando `tar -czf`.
4. Verifique com `if [ -f "$ARQUIVO" ]` e imprima `Backup criado: $ARQUIVO` e a contagem de itens internos com `tar -tzf "$ARQUIVO" | wc -l`.

## 💡 Dica
Use `BACKUP_TS="20260501_120000"` já definido no script para que a saída seja 100% previsível nos testes.

## ✅ Resultado esperado
```text
Backup criado: backups/dados_20260501_120000.tar.gz
Arquivos no pacote: 3
```

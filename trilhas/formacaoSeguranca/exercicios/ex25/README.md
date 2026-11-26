# Exercício 25 — Hardening Linux: Corrigindo Permissões Perigosas (777 → 600/644)

## 🎯 Objetivo
Endurecer um servidor corrigindo permissões abertas (`777`) em arquivos críticos de autenticação e configuração.

## 📖 Conceito (Aprenda antes de codar)
Permissão `777` (`rwxrwxrwx`) significa que **qualquer usuário ou processo comprometido** na máquina pode ler e alterar o arquivo!
Regra de ouro de Hardening:
- Chaves privadas e `.env` → `600` (`-rw-------`)
- Configurações públicas de leitura → `644` (`-rw-r--r--`)

## 📝 O que fazer
Abra o arquivo `exercicio25.sh` e complete os `# TODO:`:
1. Aplique `chmod 600` em `.env` e `id_rsa`.
2. Aplique `chmod 644` em `nginx.conf`.
3. Valide as novas permissões usando `stat -c "%a %n" .env id_rsa nginx.conf`.

## 💡 Dica
Use `chmod 600 .env id_rsa` e `chmod 644 nginx.conf`.

## ✅ Resultado esperado
```text
600 .env
600 id_rsa
644 nginx.conf
```

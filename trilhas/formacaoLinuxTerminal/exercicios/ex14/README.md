# Exercício 14 — Permissões no Linux com chmod e stat

## 🎯 Objetivo
Entender permissões octais (`r=4, w=2, x=1`) e aplicar `chmod` corretamente em arquivos e scripts.

## 📖 Conceito (Aprenda antes de codar)
Cada arquivo Linux tem 3 grupos de permissão: **Dono (u)**, **Grupo (g)** e **Outros (o)**.
- `r` (leitura) = 4 | `w` (escrita) = 2 | `x` (execução) = 1.
- `600` (`rw-------`): só o dono lê e escreve (chaves SSH, `.env`).
- `755` (`rwxr-xr-x`): dono faz tudo, outros podem ler e executar (scripts).

## 📝 O que fazer
Abra o arquivo `exercicio14.sh` e complete os `# TODO:`:
1. Ajuste `chave.pem` para permissão `600` usando `chmod`.
2. Ajuste `deploy.sh` para permissão `755` usando `chmod`.
3. Verifique o resultado com `stat -c "%a %A %n" chave.pem deploy.sh`.

## 💡 Dica
Use `chmod 600 chave.pem` e `chmod 755 deploy.sh`.

## ✅ Resultado esperado
```text
600 -rw------- chave.pem
755 -rwxr-xr-x deploy.sh
```
